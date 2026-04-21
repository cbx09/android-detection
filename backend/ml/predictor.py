from ml.model_loader import model_loader
import numpy as np

def interpret_result(pred):
    """Convert numeric prediction to label"""
    try:
        if pred == 1:
            return "Malicious"
        elif pred == 0:
            return "Benign"
        else:
            return str(pred)
    except:
        return "Unknown"

def calculate_confidence(prob_array):
    """Return max probability * 100 as confidence"""
    try:
        max_prob = np.max(prob_array)
        return f"{int(max_prob * 100)}%"
    except:
        return "N/A"

def predict(features):
    artifacts = model_loader.get_model()
    if artifacts is None or not isinstance(artifacts, dict):
        err = model_loader.error or "Unknown initialization error"
        return {
            "result": f"Model Error: {err}",
            "confidence": "0%",
            "insights": []
        }

    try:
        model = artifacts.get("model")
        explainer = artifacts.get("explainer")
        feature_names = artifacts.get("feature_names", [])

        # Ensure features is 2D
        X_test = np.array([features])

        # ML prediction
        raw_pred = model.predict(X_test)[0]
        prob_array = model.predict_proba(X_test)[0]

        result = interpret_result(raw_pred)
        confidence = calculate_confidence(prob_array)

        # SHAP EXPLANATION
        insights = []
        if explainer is not None and feature_names:
            # Get shap values for this prediction
            shap_values = explainer.shap_values(X_test)
            
            # shape for tree explainer classification is usually a list of arrays for each class
            # or an array of shape (n_samples, n_features, n_classes) depending on SHAP version.
            # In latest SHAP with RF, shap_values is a list of arrays [benign_array, malicious_array].
            
            if isinstance(shap_values, list):
                # We want the explanation for the predicted class
                class_idx = raw_pred
                sv = shap_values[class_idx][0]
            else:
                # If shap_values is 3D (samples, features, classes)
                if len(shap_values.shape) == 3:
                     sv = shap_values[0, :, raw_pred]
                else:
                     sv = shap_values[0]
            
            # Pair each feature with its absolute impact score
            feature_impacts = [(feature_names[i], sv[i]) for i in range(len(sv))]
            
            # Sort by absolute impact (highest first)
            feature_impacts.sort(key=lambda x: abs(x[1]), reverse=True)
            
            # Take top 3 for "Key Insights"
            for fn, impact in feature_impacts[:3]:
                 # Map feature names to readable strings
                 readable = format_feature_name(fn)
                 direction = "increased" if impact > 0 else "decreased"
                 insights.append({
                     "feature": readable,
                     "impact_score": round(float(impact), 3),
                     "direction": direction,
                     "description": f"{readable} {direction} probability of {result}"
                 })

        return {
            "result": result,
            "confidence": confidence,
            "insights": insights
        }

    except Exception as e:
        return {
            "result": "Error",
            "error": str(e),
            "insights": []
        }

def format_feature_name(fn):
    """Make the SHAP feature name UI friendly — must match final_dataset.csv columns."""
    mapping = {
        "methods":           "Suspicious API Calls",
        "strings":           "Embedded Strings",
        "activities":        "Activity Components",
        "services":          "Background Services",
        "receivers":         "Broadcast Receivers",
        "providers":         "Content Providers",
        "intents":           "Intent Filters",
        "send_sms":          "SEND_SMS Permission",
        "camera":            "CAMERA Permission",
        "contacts":          "CONTACTS Permission",
        "storage":           "STORAGE Permission",
        "location":          "LOCATION Permission",
        "network":           "Network / Internet Access",
        "system_alert":      "System Alert Window",
        "get_accounts":      "GET_ACCOUNTS Permission",
        "hardware_controls": "Hardware Controls",
    }
    return mapping.get(fn, fn.replace("_", " ").title())