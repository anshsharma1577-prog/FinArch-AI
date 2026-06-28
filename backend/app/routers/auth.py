from fastapi import APIRouter
from pydantic import BaseModel
from app.database.supabase import supabase

router = APIRouter()


class SignupRequest(BaseModel):
    email: str
    password: str
    full_name: str


class LoginRequest(BaseModel):
    email: str
    password: str


@router.post("/signup")
def signup(data: SignupRequest):

    try:

        auth_response = supabase.auth.sign_up(
            {
                "email": data.email,
                "password": data.password
            }
        )

        supabase.table("users").insert(
            {
                "email": data.email,
                "full_name": data.full_name
            }
        ).execute()

        return {
            "success": True,
            "message": "User created successfully"
        }

    except Exception as e:

        return {
            "success": False,
            "error": str(e)
        }


@router.post("/login")
def login(data: LoginRequest):

    try:

        response = supabase.auth.sign_in_with_password(
            {
                "email": data.email,
                "password": data.password
            }
        )

        return {
            "success": True,
            "access_token": response.session.access_token,
            "user_id": response.user.id
        }

    except Exception as e:

        return {
            "success": False,
            "error": str(e)
        }