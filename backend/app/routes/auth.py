from fastapi import APIRouter

router = APIRouter(prefix="/api/auth", tags=["Auth"])


@router.post("/register")
def register():
    return {
        "status": "success",
        "message": "Register API ready",
    }


@router.post("/login")
def login():
    return {
        "status": "success",
        "message": "Login API ready",
    }