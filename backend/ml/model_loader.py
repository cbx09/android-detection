import joblib
import os
import threading
import time

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "model.pkl")

class ModelLoader:
    def __init__(self):
        self.model = None
        self.last_loaded_time = None
        self.lock = threading.Lock()
        self.error = None

    def load_model(self):
        """Load model safely (thread-safe)"""
        with self.lock:
            if not os.path.exists(MODEL_PATH):
                self.error = f"Not found at {MODEL_PATH}"
                print("❌ model.pkl not found")
                return None

            try:
                self.model = joblib.load(MODEL_PATH)
                self.last_loaded_time = time.time()
                self.error = None
                print("✅ Model loaded successfully")
                return self.model
            except Exception as e:
                self.error = str(e)
                print("❌ Error loading model:", e)
                return None

    def get_model(self):
        """Get model (auto load if not loaded)"""
        if self.model is None:
            return self.load_model()
        return self.model

    def reload_model(self):
        """Force reload (useful for dynamic updates)"""
        print("🔄 Reloading model...")
        return self.load_model()

    def is_loaded(self):
        """Check if model is ready"""
        return self.model is not None

    def get_model_info(self):
        """Return model metadata"""
        return {
            "loaded": self.model is not None,
            "last_loaded": self.last_loaded_time
        }


# 🔥 GLOBAL INSTANCE (singleton pattern)
model_loader = ModelLoader()