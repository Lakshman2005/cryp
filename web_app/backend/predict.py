import joblib
import os
import re

MODEL_PATH = r'c:\Users\LAKSHMAN\Downloads\LMA\LMA Pro\cryp\web_app\backend\model\fraud_model.pkl'
VECTORIZER_PATH = r'c:\Users\LAKSHMAN\Downloads\LMA\LMA Pro\cryp\web_app\backend\model\tfidf_vectorizer.pkl'

def clean_text(text):
    text = text.lower()
    text = re.sub(r'[^a-zA-Z\s]', '', text)
    return text

def predict_fraud(text):
    if not os.path.exists(MODEL_PATH) or not os.path.exists(VECTORIZER_PATH):
        return "Model files not found. Please run train.py first."
    
    # Load artifacts
    model = joblib.load(MODEL_PATH)
    vectorizer = joblib.load(VECTORIZER_PATH)
    
    # Process input
    cleaned = clean_text(text)
    vectorized = vectorizer.transform([cleaned])
    
    # Predict
    prediction = model.predict(vectorized)[0]
    probability = model.predict_proba(vectorized)[0][1]
    
    return {
        "is_fraud": bool(prediction),
        "confidence": round(probability * 100, 2)
    }

if __name__ == "__main__":
    # Test cases
    test_job_real = "Software Engineer at Google. We are looking for a C++ developer with experience in distributed systems. Competitive salary and benefits."
    test_job_fake = "WORK FROM HOME!!! Earn $5000 per week. No experience required. Just send us your bank details and we will start. Urgent hiring!"
    
    print("Testing Real Job:")
    print(predict_fraud(test_job_real))
    
    print("\nTesting Suspect Job:")
    print(predict_fraud(test_job_fake))
