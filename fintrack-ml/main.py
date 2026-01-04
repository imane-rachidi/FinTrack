from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List
import numpy as np
import pandas as pd
from datetime import datetime
import math

app = FastAPI(
    title="FinTrack Expense Predictor",
    description="Predicts total monthly expenses based on daily spending in the current month",
    version="1.0"
)

class DailyExpenseDTO(BaseModel):
    day: int
    totalExpense: float

class PredictionRequest(BaseModel):
    daily_expenses: List[DailyExpenseDTO]
    month: int = None  # optional
    year: int = None   # optional

class PredictionResponse(BaseModel):
    predicted_monthly_expense: float
    confidence_note: str = None

def get_days_in_month(year: int, month: int) -> int:
    year = int(year)
    month = int(month)
    if month == 12:
        return 31
    return (datetime(year, month + 1, 1) - datetime(year, month, 1)).days

@app.post("/predict", response_model=PredictionResponse)
async def predict_monthly_expense(request: dict):
    try:
        daily_expenses = request.get("daily_expenses", [])
        month = request.get("month") or datetime.now().month
        year = request.get("year") or datetime.now().year

        # Explicit conversion to int (fixes float64 issue)
        month = int(month)
        year = int(year)

        if not daily_expenses:
            raise HTTPException(status_code=400, detail="No daily expenses provided")

        # Convert to DataFrame
        df = pd.DataFrame(daily_expenses)
        df = df.sort_values("day")

        # Ensure day is int
        df['day'] = df['day'].astype(int)

        current_day = datetime.now().day if (year == datetime.now().year and month == datetime.now().month) else df['day'].max()
        days_in_month = get_days_in_month(year, month)
        days_so_far = len(df)
        observed_days = int(df['day'].max())  # explicit int

        total_so_far = df['totalExpense'].sum()
        daily_avg = total_so_far / days_so_far if days_so_far > 0 else 0

        # === Smart Prediction Logic ===
        predictions = []
        weights = []

        # 1. Simple extrapolation
        pred1 = daily_avg * days_in_month
        predictions.append(pred1)
        weights.append(1.0)

        # 2. Recent trend (last 7 days if available)
        if days_so_far >= 7:
            recent = df[df['day'] > (observed_days - 7)]
            recent_avg = recent['totalExpense'].mean()
            pred2 = recent_avg * days_in_month
            predictions.append(pred2)
            weights.append(1.5)

        # 3. Weekday vs Weekend adjustment
        weekend_days_remaining = 0
        weekday_days_remaining = 0

        for d in range(observed_days + 1, days_in_month + 1):
            date = datetime(year, month, d)
            if date.weekday() >= 5:  # Sat/Sun
                weekend_days_remaining += 1
            else:
                weekday_days_remaining += 1

        # Observed averages
        observed_dates = [datetime(year, month, int(row['day'])) for _, row in df.iterrows()]
        weekend_spending = [row['totalExpense'] for i, row in df.iterrows() if observed_dates[i].weekday() >= 5]
        weekday_spending = [row['totalExpense'] for i, row in df.iterrows() if observed_dates[i].weekday() < 5]

        avg_weekend = np.mean(weekend_spending) if weekend_spending else daily_avg
        avg_weekday = np.mean(weekday_spending) if weekday_spending else daily_avg

        remaining_pred = (avg_weekday * weekday_days_remaining) + (avg_weekend * weekend_days_remaining)
        pred3 = total_so_far + remaining_pred

        predictions.append(pred3)
        weights.append(2.0)

        # 4. Early-month smoothing
        if days_so_far < 10:
            historical_typical = daily_avg * 30  # rough average month
            predictions.append(historical_typical)
            weights.append(0.8)

        # Weighted average
        final_prediction = np.average(predictions, weights=weights)

        # Round
        final_prediction = round(final_prediction, 2)

        # Confidence note
        if days_so_far <= 5:
            note = "Early in month – prediction has higher uncertainty"
        elif days_so_far <= 15:
            note = "Mid-month – moderate confidence"
        else:
            note = "Strong confidence based on current trend"

        return PredictionResponse(
            predicted_monthly_expense=final_prediction,
            confidence_note=note
        )

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/")
def health():
    return {"status": "ML Service Running", "current_date": datetime.now().isoformat()}