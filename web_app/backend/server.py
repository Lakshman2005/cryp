from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import os
import re

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

MODEL_PATH = r'c:\Users\LAKSHMAN\Downloads\LMA\LMA Pro\cryp\web_app\backend\model\fraud_model.pkl'
VECTORIZER_PATH = r'c:\Users\LAKSHMAN\Downloads\LMA\LMA Pro\cryp\web_app\backend\model\tfidf_vectorizer.pkl'

def clean_text(text):
    text = text.lower()
    text = re.sub(r'[^a-zA-Z\s]', '', text)
    return text

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        if not data or 'text' not in data:
            return jsonify({"error": "No text provided"}), 400
        
        text = data['text']
        
        if not os.path.exists(MODEL_PATH) or not os.path.exists(VECTORIZER_PATH):
            return jsonify({"error": "Model files not found"}), 500
        
        # Load artifacts
        model = joblib.load(MODEL_PATH)
        vectorizer = joblib.load(VECTORIZER_PATH)
        
        # Process input
        cleaned = clean_text(text)
        vectorized = vectorizer.transform([cleaned])
        
        # Predict
        prediction = model.predict(vectorized)[0]
        probability = model.predict_proba(vectorized)[0][1]
        
        # We need to handle the case where probability is for the positive class (fraud)
        # Random Forest returns an array of probabilities for each class.
        # Assuming class 1 is fraud and class 0 is real.
        
        return jsonify({
            "is_fraud": bool(prediction),
            "confidence": round(float(probability) * 100, 2)
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    print("Starting CryptoForge ML Server...")
    app.run(port=5000, debug=True)
