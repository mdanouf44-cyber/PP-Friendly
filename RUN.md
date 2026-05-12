# How to Run the PCOD/PCOS Detection Software

This project consists of a **FastAPI backend** and a **React (Vite) frontend**.

## Prerequisites
- **Python 3.10+**
- **Node.js 18+**
- **npm** or **yarn**

---

## 1. Running Backend and Frontend Simultaneously (Recommended)
We have configured a root-level orchestrator to launch both services with a single command.

1. Ensure you are in the project root directory.
2. Install the orchestrator dependency:
   ```bash
   npm install
   ```
3. Run both services:
   ```bash
   npm start
   ```
   - Frontend will be at: `http://localhost:5173`
   - Backend API will be at: `http://localhost:8000`
   - API Docs: `http://localhost:8000/docs`

---

## 2. Running Manually (Separate Terminals)

### Backend (FastAPI)
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Create a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the server:
   ```bash
   uvicorn main:app --reload --port 8000
   ```

### Frontend (React + Vite)
1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

---

## 3. Database Migration (Supabase)

This project is configured to use Supabase as a production database. To enable it:

1. **Prerequisites**: Ensure you have a Supabase project created.
2. **Environment Variables**: Create a `.env` file in the `backend` directory with your database connection string:
   ```env
   DATABASE_URL=postgresql://postgres:[YOUR_PASSWORD]@db.slbxbuenfvxnhdahudtg.supabase.co:5432/postgres
   ```
3. **Database Drivers**: Install the required driver:
   ```bash
   pip install psycopg2-binary python-dotenv
   ```
4. **App Initialization**: When the server starts, it will automatically connect to Supabase if the `DATABASE_URL` is present.

---

## Troubleshooting
- **Port Conflict:** If port 8000 or 5173 is in use, the services may fail to start. Ensure no other instances are running.
- **Node Version:** If you see errors related to `vite`, ensure you are on a modern Node.js version (`node -v`).
