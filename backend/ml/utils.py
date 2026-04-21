import re

# ===============================
# FEATURE EXTRACTION UTILS
# ===============================
# These features MUST match exactly what build.py extracts into final_dataset.csv:
# methods, strings, activities, services, receivers, providers, intents,
# send_sms, camera, contacts, storage, location, network, system_alert,
# get_accounts, hardware_controls
# (16 features total, same order as dataset columns)

FEATURE_NAMES = [
    "methods", "strings", "activities", "services", "receivers",
    "providers", "intents", "send_sms", "camera", "contacts",
    "storage", "location", "network", "system_alert",
    "get_accounts", "hardware_controls"
]

def build_feature_vector(permissions, method_names, strings_list, 
                         activities=None, services=None, receivers=None,
                         providers=None, intents=None):
    """
    Produce a feature vector that matches the 16-column layout used in
    final_dataset.csv (and therefore the trained model artifact).

    Parameters
    ----------
    permissions   : list[str]  – e.g. from a.get_permissions()
    method_names  : list[str]  – e.g. from dx.get_methods()
    strings_list  : list[str]  – e.g. from dx.get_strings()
    activities    : list / None
    services      : list / None
    receivers     : list / None
    providers     : list / None
    intents       : list / None  (placeholder; usually 0 in dataset)
    """
    perm_str = " ".join([str(p).upper() for p in permissions])

    feat = {
        # Counts (normalised later inside the model; raw ints are fine)
        "methods":           len(method_names),
        "strings":           len(strings_list),
        "activities":        len(activities)  if activities  is not None else 0,
        "services":          len(services)    if services    is not None else 0,
        "receivers":         len(receivers)   if receivers   is not None else 0,
        "providers":         len(providers)   if providers   is not None else 0,
        "intents":           len(intents)     if intents     is not None else 0,

        # Permission booleans – same mapping as build.py / extract_features()
        "send_sms":          1 if "SMS"                in perm_str else 0,
        "camera":            1 if "CAMERA"             in perm_str else 0,
        "contacts":          1 if "CONTACTS"           in perm_str else 0,
        "storage":           1 if "STORAGE"            in perm_str else 0,
        "location":          1 if "LOCATION"           in perm_str else 0,
        "network":           1 if ("INTERNET" in perm_str or "NETWORK" in perm_str) else 0,
        "system_alert":      1 if "SYSTEM_ALERT_WINDOW" in perm_str else 0,
        "get_accounts":      1 if "GET_ACCOUNTS"       in perm_str else 0,
        "hardware_controls": 1 if ("BLUETOOTH" in perm_str or "AUDIO" in perm_str) else 0,
    }

    # Return in the exact same column order as the dataset
    return [feat[col] for col in FEATURE_NAMES]