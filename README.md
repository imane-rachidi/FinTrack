# FinTrack

**Smart Personal Finance Manager with AI-Powered Expense Prediction**

FinTrack is a full-stack web application that helps you track income & expenses, manage monthly budgets, visualize spending, and **predicts your total monthly expenses using AI** based on daily trends and habits.

![Dashboard Preview](screenshots/dashboard.png) <!-- Add real screenshots later -->

## ✨ Key Features

- Secure user authentication (JWT)
- Add/edit/delete transactions (income & expenses)
- Set monthly budgets per category with progress tracking & alerts
- Interactive dashboard with stats, balance, and pie chart
- **AI Expense Prediction** (Python FastAPI service)
  - Forecasts end-of-month total
  - Considers recent trends & weekday/weekend patterns
  - Confidence notes for early/mid/late month
- Responsive & modern UI
- Professional empty states & onboarding guide

## 🛠️ Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Backend     | Java Spring Boot + Spring Security + JPA |
| Database    | PostgreSQL                          |
| Frontend    | React.js (Vite) + Axios + Recharts  |
| AI/ML       | Python FastAPI + Pandas + NumPy     |
| Auth        | JWT                                 |

## 📁 Project Structure
FinTrack/
├── backend/         # Spring Boot REST API
├── frontend/        # React/Vite frontend
├── ml-service/      # FastAPI AI prediction service
└── README.md


## 🚀 How to Run Locally

### Prerequisites
- Java 17+
- Node.js 18+
- Python 3.9+
- PostgreSQL (create database `fintrack`)

### 1. Backend
```bash
cd backend
# Edit application.properties with your DB credentials
./mvnw spring-boot:run
# Runs on http://localhost:8080

2. ML Service
Bashcd ml-service
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port=5000
3. Frontend
Bashcd frontend
npm install
npm run dev
# Runs on http://localhost:5173