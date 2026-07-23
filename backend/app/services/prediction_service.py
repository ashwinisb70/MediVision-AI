import os
import joblib
import pandas as pd

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ML_DIR = os.path.join(BASE_DIR, "ml")

MODEL_PATH = os.path.join(ML_DIR, "disease_model.pkl")
ENCODER_PATH = os.path.join(ML_DIR, "label_encoder.pkl")
DATASET_PATH = os.path.join(ML_DIR, "Training.csv")

model = None
label_encoder = None
symptom_columns = []
symptom_lookup = {}


def load_prediction_assets():
    global model, label_encoder, symptom_columns, symptom_lookup

    if not os.path.exists(MODEL_PATH):
        return False

    model = joblib.load(MODEL_PATH)
    label_encoder = joblib.load(ENCODER_PATH)

    df = pd.read_csv(DATASET_PATH)
    df = df.loc[:, ~df.columns.str.contains("^Unnamed")]

    symptom_columns = list(df.drop("prognosis", axis=1).columns)
    symptom_lookup = {symptom.lower().strip(): symptom for symptom in symptom_columns}

    return True


def get_symptoms():
    if not symptom_columns:
        load_prediction_assets()

    return symptom_columns


def predict_disease(selected_symptoms):
    if model is None or label_encoder is None:
        loaded = load_prediction_assets()
        if not loaded:
            raise Exception("Model not found. Please train the model first.")

    input_vector = [0] * len(symptom_columns)
    matched_symptoms = []
    unknown_symptoms = []

    for symptom in selected_symptoms:
        normalized = str(symptom).lower().strip()

        if normalized in symptom_lookup:
            original = symptom_lookup[normalized]
            index = symptom_columns.index(original)
            input_vector[index] = 1
            matched_symptoms.append(original)
        else:
            unknown_symptoms.append(symptom)

    if not matched_symptoms:
        raise Exception("No valid symptoms matched the model.")

    prediction = model.predict([input_vector])[0]
    disease = label_encoder.inverse_transform([prediction])[0]

    confidence = None
    if hasattr(model, "predict_proba"):
        probabilities = model.predict_proba([input_vector])[0]
        confidence = round(float(max(probabilities)) * 100, 2)

    return {
        "prediction": disease,
        "confidence": confidence,
        "matched_symptoms": matched_symptoms,
        "unknown_symptoms": unknown_symptoms,
    }