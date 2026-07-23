from pydantic import BaseModel
from typing import List, Optional


class PredictionRequest(BaseModel):
    symptoms: List[str]


class PredictionResponse(BaseModel):
    status: str
    prediction: str
    confidence: Optional[float] = None
    matched_symptoms: List[str]
    unknown_symptoms: List[str]