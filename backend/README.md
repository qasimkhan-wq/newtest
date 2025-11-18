# Emma Advisor Backend API

FastAPI backend for the Emma Advisor college planning application.

## Prerequisites

- Python 3.11 or higher
- pip (Python package manager)

## Setup

1. Create a virtual environment:
```bash
python -m venv venv
```

2. Activate the virtual environment:
- Windows: `venv\Scripts\activate`
- macOS/Linux: `source venv/bin/activate`

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Configure environment variables:
- Copy `.env.example` to `.env`
- Update the `MONGODB_URI` with your MongoDB connection string

## Running the Server

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at:
- API: http://localhost:8000
- Interactive docs: http://localhost:8000/docs
- Health check: http://localhost:8000/api/v1/healthz

## API Endpoints

### Health Check
- **GET** `/api/v1/healthz` - Verify API and database connectivity

## Development

The API uses:
- FastAPI for the web framework
- Motor for async MongoDB operations
- Uvicorn as the ASGI server
- CORS middleware for frontend communication