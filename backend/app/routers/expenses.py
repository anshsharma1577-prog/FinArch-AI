from fastapi import APIRouter
from pydantic import BaseModel
from app.database.supabase import supabase

router = APIRouter()


class ExpenseRequest(BaseModel):
    title: str
    category: str
    amount: float


@router.get("/expenses")
def get_expenses():

    try:

        response = supabase.table("expenses").select("*").execute()

        return {
            "success": True,
            "data": response.data
        }

    except Exception as e:

        return {
            "success": False,
            "error": str(e)
        }


@router.post("/expenses")
def create_expense(data: ExpenseRequest):

    try:

        response = supabase.table("expenses").insert({
            "title": data.title,
            "category": data.category,
            "amount": data.amount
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
    