import os
import joblib
import pandas as pd

from sklearn.preprocessing import LabelEncoder
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score

CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))

DATASET_PATH = os.path.join(CURRENT_DIR, "Training.csv")
MODEL_PATH = os.path.join(CURRENT_DIR, "disease_model.pkl")
ENCODER_PATH = os.path.join(CURRENT_DIR, "label_encoder.pkl")


def train_model():
    if not os.path.exists(DATASET_PATH):
        raise FileNotFoundError("Training.csv not found inside app/ml folder.")

    df = pd.read_csv(DATASET_PATH)
    df = df.loc[:, ~df.columns.str.contains("^Unnamed")]

    X = df.drop("prognosis", axis=1)
    y = df["prognosis"]

    label_encoder = LabelEncoder()
    y_encoded = label_encoder.fit_transform(y)

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y_encoded,
        test_size=0.2,
        random_state=42,
    )

    model = RandomForestClassifier(
        n_estimators=200,
        random_state=42,
    )

    model.fit(X_train, y_train)

    predictions = model.predict(X_test)
    accuracy = accuracy_score(y_test, predictions)

    joblib.dump(model, MODEL_PATH)
    joblib.dump(label_encoder, ENCODER_PATH)

    print("Model trained successfully")
    print("Accuracy:", round(accuracy * 100, 2), "%")
    print("Saved:", MODEL_PATH)
    print("Saved:", ENCODER_PATH)


if __name__ == "__main__":
    train_model()