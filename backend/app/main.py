from fastapi import FastAPI
from app.routers.expenses import router as expenses_router
from app.routers.goals import router as goals_router
from app.routers.dashboard import router as dashboard_router

app = FastAPI(
    title="FinArc AI API",
    version="1.0.0"
)

app.include_router(expenses_router)
app.include_router(goals_router)
app.include_router(dashboard_router)

@app.get("/")
def home():
    return {
        "message": "FinArc AI Backend Running Successfully"
    }

@app.get("/health")
def health():
    return {
        "status": "healthy"
    }