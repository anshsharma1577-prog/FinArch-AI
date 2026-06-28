from fastapi import APIRouter
from app.database.supabase import supabase

router = APIRouter()


@router.get("/dashboard")
def get_dashboard():

    try:

        expenses = supabase.table("expenses").select("*").execute()
        goals = supabase.table("goals").select("*").execute()

        total_expenses = sum(
            float(item["amount"])
            for item in expenses.data
        )

        total_goals = len(goals.data)

        return {
            "success": True,
            "total_expenses": total_expenses,
            "total_goals": total_goals,
            "expense_count": len(expenses.data)
        }

    except Exception as e:

        return {
            "success": False,
            "error": str(e)
        }