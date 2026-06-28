from fastapi import APIRouter
from pydantic import BaseModel
from app.database.supabase import supabase

router = APIRouter()


class GoalRequest(BaseModel):
    title: str
    target_amount: float
    current_amount: float
    target_date: str
    status: str


@router.get("/goals")
def get_goals():

    try:

        response = supabase.table("goals").select("*").execute()

        return {
            "success": True,
            "data": response.data
        }

    except Exception as e:

        return {
            "success": False,
            "error": str(e)
        }


@router.post("/goals")
def create_goal(data: GoalRequest):

    try:

        response = supabase.table("goals").insert({
            "title": data.title,
            "target_amount": data.target_amount,
            "current_amount": data.current_amount,
            "target_date": data.target_date,
            "status": data.status
        }).execute()

        return {
            "success": True,
            "data": response.data
        }

    except Exception as e:

        return {
            "success": False,
            "error": str(e)
        }