from androguard.misc import AnalyzeAPK
import hashlib

from ml.utils import build_feature_vector
from ml.predictor import predict

# 🔹 HASH GENERATION
def generate_hash(file_path):
    with open(file_path, "rb") as f:
        return hashlib.sha256(f.read()).hexdigest()

# 🔹 DYNAMIC SIMULATION MOCK (DETERMINISTIC)
def simulate_dynamic_analysis(permissions, strings_list):
    # Return simulated behavior that influences the threats display in frontend.
    # Deterministic mapping instead of random:
    has_network = any('INTERNET' in str(p).upper() for p in permissions)
    has_runtime = any('exec' in str(s).lower() or 'loadclass' in str(s).lower() for s in strings_list)
    
    threats = []
    if has_network:
        threats.append({
            "label": "Suspicious Network Communication",
            "severity": "high",
            "icon_name": "Public"
        })
    if has_runtime:
         threats.append({
            "label": "Evasive Runtime Actions Detected",
            "severity": "critical",
            "icon_name": "Warning"
        })
    return {
        "network_activity": has_network,
        "runtime_action": has_runtime,
        "dynamic_threats": threats
    }

# 🔥 MAIN PARSING FUNCTION
def analyze_apk(file_path):
    try:
        # Reverse Engineering block
        a, d, dx = AnalyzeAPK(file_path)

        file_hash = generate_hash(file_path)

        permissions = a.get_permissions()

        # Extract activities / services / receivers / providers from manifest
        activities_list  = list(a.get_activities())  if hasattr(a, 'get_activities')  else []
        services_list    = list(a.get_services())    if hasattr(a, 'get_services')    else []
        receivers_list   = list(a.get_receivers())   if hasattr(a, 'get_receivers')   else []
        providers_list   = list(a.get_providers())   if hasattr(a, 'get_providers')   else []

        # Extract method names
        method_names = []
        for method in dx.get_methods():
            try:
                method_names.append(method.get_method().get_name())
            except:
                pass
                
        # Extract strings
        strings_list = []
        try:
            for str_val in dx.get_strings():
                strings_list.append(str_val.get_value())
        except:
            pass

        # Static Feature Array — must match same 16-column order as final_dataset.csv
        features = build_feature_vector(
            permissions, method_names, strings_list,
            activities=activities_list, services=services_list,
            receivers=receivers_list,   providers=providers_list
        )

        # Dynamic Simulation
        dynamic_data = simulate_dynamic_analysis(permissions, strings_list)

        # ML Prediction & SHAP
        ml_result = predict(features)

        result_val = ml_result.get("result", "Benign")
        conf_val = ml_result.get("confidence", "50%").replace("%", "")
        insights = ml_result.get("insights", [])

        # Additional static threats mapped for UI
        threats = dynamic_data.get("dynamic_threats", [])
        if len(permissions) > 15:
            threats.append({
                "label": "Excessive Permissions Requested",
                "severity": "medium",
                "icon_name": "LockOpen"
            })

        return {
            "status": "success",
            "prediction": result_val,
            "confidence": int(conf_val) if conf_val.isdigit() else 50,
            "riskLevel": "HIGH" if result_val == "Malicious" else "LOW",
            "hash": file_hash,
            "permissions": permissions[:15],
            "insights": insights,
            "threats": threats,
            "static_data": {
                "methods": len(method_names),
                "strings": len(strings_list)
            }
        }

    except Exception as e:
        return {
            "status": "error",
            "message": str(e)
        }