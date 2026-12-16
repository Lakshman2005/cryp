# CryptoForge: Advanced Cryptographic Framework & Fraud Detection

## Overview
CryptoForge is a comprehensive security project that integrates industry-standard encryption algorithms with modern machine learning techniques. It features a robust implementation of AES (128/256) and a dynamic Key-Dependent XOR cipher, complemented by a React-based web dashboard and an ML-powered Fraud Detection system.

## Project Structure
- **`doc/`**: Contains the final IEEE conference papers (Original and Implementation) and system diagrams.
- **`web_app/frontend/`**: The "Cyber-Nexus" UI built with React and Vite.
- **`web_app/backend/`**: Machine learning modules, training scripts, and the `fake_job_postings.csv` dataset.
- **`web_app/backend/model/`**: Serialized ML artifacts (`fraud_model.pkl`, `tfidf_vectorizer.pkl`).

## Key Features
- **AES-256/128 Encryption**: Secure file processing utilizing OpenSSL 3.0 standards via CBC mode.
- **Key-Dependent XOR**: A dynamic cryptographic layer that utilizes deterministic shuffles to break structural regularity.
- **Fraud Guard (ML)**: A Random Forest Classifier with **98.07% accuracy** designed to detect fraudulent job postings in real-time.
- **Security Dashboard**: Live analytics for encryption throughput and system integrity.

## Prerequisites
- **Node.js**: Required for the web frontend.
- **Python 3.8+**: Required for the ML backend scripts.

## How to Run

### 1. Backend API (ML Engine)
The backend must be running for the "Fraud Guard" feature to work.
```bash
cd web_app/backend
pip install pandas scikit-learn joblib nltk flask flask-cors
python server.py
```
The server will start on `http://localhost:5000`.

### 2. Web Application (Frontend)
Initialize the modern UI dashboard:
```bash
cd web_app/frontend
npm install
npm run dev
```
Navigate to the URL shown in your terminal (usually `http://localhost:5174`).

### 3. Training & Testing (Optional)
To re-train or manually test the fraud detection engine:
```bash
cd web_app/backend
# To Train:
python train.py
# To Test Inference:
python predict.py
```

## System Requirements
- OS: Windows / Linux / macOS
- RAM: Minimum 4GB (Recommended 8GB for ML processing)
- Disk Space: ~200MB (including dataset and model artifacts)

## Authors
- Mr. E. Vimal Raj (Assistant Professor)
- Sanga Jaswanth Rana
- Sagili Manoj Kumar Reddy
- Shaik Mohammed Yasir Abrar
- Satya Sai Seshank Tamarapu

---
*Developed for academic evaluation at Mohan Babu University.*
