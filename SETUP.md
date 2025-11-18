# Emma Advisor - Setup Instructions

## Prerequisites

Before setting up the project, ensure you have the following installed:

### Required Software
1. **Python 3.11+** - [Download Python](https://www.python.org/downloads/)
2. **Git** - [Download Git](https://git-scm.com/downloads)
3. **Node.js 18+** (for frontend) - [Download Node.js](https://nodejs.org/)

## Initial Setup

### 1. Install Python
- Download and install Python 3.11 or higher from python.org
- During installation, make sure to check "Add Python to PATH"
- Verify installation: `python --version` or `python3 --version`

### 2. Install Git
- Download and install Git from git-scm.com
- Verify installation: `git --version`

### 3. Initialize Git Repository
Once Git is installed, initialize the repository:
```bash
git init
git add .
git commit -m "Initial commit: Sprint S0 - Backend environment setup"
```

### 4. Backend Setup
Navigate to the backend directory and set up the Python environment:

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The backend API will be available at:
- API: http://localhost:8000
- Interactive docs: http://localhost:8000/docs
- Health check: http://localhost:8000/api/v1/healthz

### 5. Frontend Setup
The frontend is already set up in the `frontend/` directory. To run it:

```bash
cd frontend
npm install  # or pnpm install
npm run dev  # or pnpm dev
```

## Project Structure

```
flying-iguana-spin/
├── backend/              # FastAPI backend
│   ├── main.py          # Main application file
│   ├── requirements.txt # Python dependencies
│   ├── .env            # Environment variables (not in git)
│   ├── .env.example    # Environment template
│   └── README.md       # Backend documentation
├── frontend/            # React frontend
└── SETUP.md            # This file
```

## Environment Configuration

The backend uses MongoDB Atlas for data storage. The connection string is configured in `backend/.env`:

```
MONGODB_URI=mongodb+srv://jane_db_user:yfbfOVpzWOzCSeIG@cluster0.gn52inb.mongodb.net/?appName=Cluster0
```

## Sprint S0 Completion Status

✅ Backend directory structure created
✅ FastAPI application with MongoDB connection
✅ Health check endpoint (`/api/v1/healthz`)
✅ CORS enabled for frontend communication
⏳ Git repository initialization (requires Git installation)
⏳ Python virtual environment setup (requires Python installation)

## Next Steps

1. Install Python and Git if not already installed
2. Run the setup commands above
3. Verify the backend is running by visiting http://localhost:8000/api/v1/healthz
4. Proceed to Sprint S1 for user authentication implementation