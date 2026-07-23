from fastapi import APIRouter, HTTPException

from app.schemas.prediction_schema import PredictionRequest
from app.services.prediction_service import get_symptoms, predict_disease

router = APIRouter(prefix="/api", tags=["Prediction"])


@router.get("/symptoms")
def symptoms():
    symptoms_list = get_symptoms()

    return {
        "status": "success",
        "count": len(symptoms_list),
        "symptoms": symptoms_list,
    }


@router.post("/predict")
def predict(request: PredictionRequest):
    if not request.symptoms:
        raise HTTPException(
            status_code=400,
            detail="Please select at least one symptom.",
        )

    try:
        result = predict_disease(request.symptoms)

        return {
            "status": "success",
            **result,
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=str(error),
        )