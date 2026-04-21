import os
import csv
import gc
import sys
import logging

try:
    from androguard.core.apk import APK
except ImportError:
    print("❌ Androguard is not installed! Run: pip install androguard")
    sys.exit(1)

# Configure directories based on project root
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APK_DIR = os.path.join(BASE_DIR, "data", "apk_samples")
PROCESSED_DIR = os.path.join(BASE_DIR, "data", "processed")
OUTPUT_CSV = os.path.join(PROCESSED_DIR, "final_dataset.csv")

os.makedirs(PROCESSED_DIR, exist_ok=True)

# Important Features derived from research
TARGET_FEATURES = [
    "methods", "strings", "activities", "services", "receivers", "providers", 
    "intents", "send_sms", "camera", "contacts", "storage", "location", 
    "network", "system_alert", "get_accounts", "hardware_controls"
]

def extract_features(apk_path, label):
    """
    Safely decompiles a single generic APK file and maps permissions/calls
    into structured integer vectors for ML.
    """
    try:
        logging.info(f"🔨 Decompiling physical file: {os.path.basename(apk_path)}")
        a = APK(apk_path)
        
        # Base metadata counts
        feat = {
            "methods": 0,
            "strings": 0,
            "activities": len(a.get_activities()) if hasattr(a, 'get_activities') else 0,
            "services": len(a.get_services()) if hasattr(a, 'get_services') else 0,
            "receivers": len(a.get_receivers()) if hasattr(a, 'get_receivers') else 0,
            "providers": len(a.get_providers()) if hasattr(a, 'get_providers') else 0,
            "intents": 0  # Placeholder, extracted below if available
        }
        
        permissions = a.get_permissions()
        perm_str = " ".join([str(p).upper() for p in permissions])
        
        # Permission booleans map linearly to int (0/1)
        feat["send_sms"] = 1 if "SMS" in perm_str else 0
        feat["camera"] = 1 if "CAMERA" in perm_str else 0
        feat["contacts"] = 1 if "CONTACTS" in perm_str else 0
        feat["storage"] = 1 if "STORAGE" in perm_str else 0
        feat["location"] = 1 if "LOCATION" in perm_str else 0
        feat["network"] = 1 if "INTERNET" in perm_str or "NETWORK" in perm_str else 0
        feat["system_alert"] = 1 if "SYSTEM_ALERT_WINDOW" in perm_str else 0
        feat["get_accounts"] = 1 if "GET_ACCOUNTS" in perm_str else 0
        feat["hardware_controls"] = 1 if "BLUETOOTH" in perm_str or "AUDIO" in perm_str else 0
        
        # Explicit labeling: 1 = Malware, 0 = Benign
        feat["LABEL"] = 1 if label == "malware" else 0
        
        # Cleanup memory immediately after extraction processing
        del a
        gc.collect() 
        return feat
        
    except Exception as e:
        print(f"⚠️ Failed to extract {os.path.basename(apk_path)}. Error: {e}")
        return None

def build_dataset():
    print(f"🚀 Initiating Physical Extraction Sandbox...")
    
    benign_path = os.path.join(APK_DIR, "benign")
    malware_path = os.path.join(APK_DIR, "malware")
    
    # Collect valid file paths
    benign_files = [os.path.join(benign_path, f) for f in os.listdir(benign_path) if f.endswith(".apk")] if os.path.exists(benign_path) else []
    malware_files = [os.path.join(malware_path, f) for f in os.listdir(malware_path) if f.endswith(".apk")] if os.path.exists(malware_path) else []
    
    print(f"📁 Found {len(benign_files)} Benign APKs and {len(malware_files)} Malware APKs locally.")
    
    if len(benign_files) == 0 and len(malware_files) == 0:
        print("❌ No APKs found. Run download_apks.py first or drop them into the folders manually.")
        return

    features = TARGET_FEATURES + ["LABEL"]
    
    # Process and write streams incrementally to CSV to avoid RAM crashes
    print(f"✍️ Compiling logic stream directly to {OUTPUT_CSV}...")
    with open(OUTPUT_CSV, mode='w', newline='') as csvfile:
        writer = csv.DictWriter(csvfile, fieldnames=features)
        writer.writeheader()
        
        total_processed = 0
        
        # Deconstruct benign tier
        for f in benign_files:
            row = extract_features(f, "benign")
            if row:
                writer.writerow(row)
                total_processed += 1
                
        # Deconstruct malicious tier        
        for f in malware_files:
            row = extract_features(f, "malware")
            if row:
                writer.writerow(row)
                total_processed += 1

    print(f"✅ Sandbox Complete! Successfully engineered {total_processed} physical vectors into {OUTPUT_CSV}.")

if __name__ == "__main__":
    build_dataset()
