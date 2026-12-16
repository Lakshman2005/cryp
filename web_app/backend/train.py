import pandas as pd
import numpy as np
import os
import joblib
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, accuracy_score
import nltk
from nltk.corpus import stopwords
import re

# Download NLTK data
nltk.download('stopwords', quiet=True)

# Initialize paths
DATA_PATH = r'c:\Users\LAKSHMAN\Downloads\LMA\LMA Pro\cryp\web_app\backend\data\fake_job_postings.csv'
MODEL_DIR = r'c:\Users\LAKSHMAN\Downloads\LMA\LMA Pro\cryp\web_app\backend\model'

if not os.path.exists(MODEL_DIR):
    os.makedirs(MODEL_DIR)

print("Loading dataset...")
df = pd.read_csv(DATA_PATH)

# Data Preprocessing
print("Preprocessing data...")
# Fill missing values
df.fillna('', inplace=True)

# Combine relevant text features
df['text'] = df['title'] + ' ' + df['location'] + ' ' + df['department'] + ' ' + \
             df['company_profile'] + ' ' + df['description'] + ' ' + \
             df['requirements'] + ' ' + df['benefits']

# Select features and target
X = df['text']
y = df['fraudulent']

# Clean text function
def clean_text(text):
    text = text.lower()
    text = re.sub(r'[^a-zA-Z\s]', '', text)
    return text

print("Cleaning text...")
X = X.apply(clean_text)

# Split data
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

# Vectorization
print("Vectorizing text (TF-IDF)...")
vectorizer = TfidfVectorizer(max_features=5000, stop_words='english')
X_train_tfidf = vectorizer.fit_transform(X_train)
X_test_tfidf = vectorizer.transform(X_test)

# Model Training
print("Training Random Forest Classifier...")
model = RandomForestClassifier(n_estimators=100, random_state=42, n_jobs=-1)
model.fit(X_train_tfidf, y_train)

# Evaluation
print("Evaluating model...")
y_pred = model.predict(X_test_tfidf)
print(f"Accuracy: {accuracy_score(y_test, y_pred)}")
print(classification_report(y_test, y_pred))

# Saving artifacts
print("Saving model and vectorizer...")
joblib.dump(model, os.path.join(MODEL_DIR, 'fraud_model.pkl'))
joblib.dump(vectorizer, os.path.join(MODEL_DIR, 'tfidf_vectorizer.pkl'))

print("Training completed successfully.")
