import os
import requests
import time

# ==========================================
# 🛑 CONFIGURATION: INSERT YOUR API KEY HERE
# ==========================================
ANDROZOO_API_KEY = "61ff7f3e25598cf74fd454b7a30e6c1134bb85527df36fdd66592176d5949f7c"

# Ensure the output directories exist
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BENIGN_DIR = os.path.join(BASE_DIR, "data", "apk_samples", "benign")
MALWARE_DIR = os.path.join(BASE_DIR, "data", "apk_samples", "malware")

os.makedirs(BENIGN_DIR, exist_ok=True)
os.makedirs(MALWARE_DIR, exist_ok=True)

def download_apk(sha256, is_malware=True):
    """
    Downloads an APK physically from AndroZoo.
    """
    if ANDROZOO_API_KEY == "YOUR_API_KEY_HERE":
        print("❌ Error: You must insert your AndroZoo API Key in the script first!")
        return False

    url = f"https://androzoo.uni.lu/api/download?apikey={ANDROZOO_API_KEY}&sha256={sha256}"
    filename = f"{sha256}.apk"
    save_path = os.path.join(MALWARE_DIR if is_malware else BENIGN_DIR, filename)

    if os.path.exists(save_path):
        print(f"✅ {filename} already exists. Skipping.")
        return True

    print(f"📥 Downloading {'Malware' if is_malware else 'Benign'}: {sha256}...")
    
    try:
        response = requests.get(url, stream=True)
        if response.status_code == 200:
            with open(save_path, 'wb') as f:
                for chunk in response.iter_content(chunk_size=1024*1024):
                    if chunk:
                        f.write(chunk)
            print(f"🎉 Success!")
            return True
        else:
            print(f"❌ Failed to download {sha256}. HTTP Status: {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Exception occurred: {e}")
        return False

if __name__ == "__main__":
    print("🚀 Initializing Enterprise AndroZoo Auto-Downloader...")
    
    CSV_PATH = "/Users/chakra/Downloads/latest.csv"
    
    malware_hashes = []
    benign_hashes = []
    
    TARGET_COUNT = 200  # 200 of each
    
    if not os.path.exists(CSV_PATH):
        print(f"❌ Error: Could not find latest.csv at {CSV_PATH}")
        sys.exit(1)
        
    print("📊 Scanning 6.6GB AndroZoo Database for targets...")
    try:
        import csv
        with open(CSV_PATH, 'r') as f:
            reader = csv.reader(f)
            next(reader) # skip header
            
            for row in reader:
                if len(row) < 8: continue
                sha256 = row[0]
                
                try:
                    vt_detection = int(row[7]) if row[7] else 0
                except ValueError:
                    continue
                    
                if vt_detection == 0 and len(benign_hashes) < TARGET_COUNT:
                    benign_hashes.append(sha256)
                elif vt_detection >= 5 and len(malware_hashes) < TARGET_COUNT:
                    malware_hashes.append(sha256)
                    
                if len(benign_hashes) == TARGET_COUNT and len(malware_hashes) == TARGET_COUNT:
                    break
    except Exception as e:
        print(f"❌ Failed parsing CSV: {e}")
        
    print(f"🎯 Target Acquired! {len(malware_hashes)} Malware | {len(benign_hashes)} Benign")
    
    for m_hash in malware_hashes:
        download_apk(m_hash, is_malware=True)
        time.sleep(1) # Prevent server rate-limiting
        
    for b_hash in benign_hashes:
        download_apk(b_hash, is_malware=False)
        time.sleep(1)

    print("✅ All downloads complete.")
