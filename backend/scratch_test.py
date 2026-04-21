import pandas as pd
from sklearn.ensemble import RandomForestClassifier, VotingClassifier
from sklearn.svm import SVC
from sklearn.neural_network import MLPClassifier
import xgboost as xgb
from sklearn.model_selection import train_test_split
import joblib

df = pd.read_csv("ml/androzoo_features.csv")
X = df.drop(columns=["LABEL", "pkg_name", "sha256", "apk_size", "vt_detection"], errors="ignore")
y = df["LABEL"]

rf = RandomForestClassifier(n_estimators=50, max_depth=10, random_state=42)
svm = SVC(probability=True, kernel="linear", random_state=42)
xgb_model = xgb.XGBClassifier(use_label_encoder=False, eval_metric="logloss", random_state=42)
nn = MLPClassifier(hidden_layer_sizes=(32, 16), max_iter=200, random_state=42)

voting_clf = VotingClassifier(
    estimators=[("rf", rf), ("svm", svm), ("xgb", xgb_model), ("nn", nn)],
    voting="soft"
)

voting_clf.fit(X, y)
print("Trained voting.")
