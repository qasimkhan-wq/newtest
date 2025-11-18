# Frontend API Utilities

This directory contains utilities for connecting the frontend to the backend API.

## Files

- **`api.ts`**: Base API client for making HTTP requests
- **`auth.ts`**: Authentication service for login, signup, and token management
- **`index.ts`**: Exports all utilities for easy importing

## Environment Variables

The API URL is configured via environment variables in `.env`:

```
VITE_API_URL=http://localhost:8000
```

## Usage Examples

### Making API Requests

```typescript
import { api } from '@/utils';

// GET request
const data = await api.get('/api/v1/endpoint');

// POST request with authentication
const token = AuthService.getToken();
const result = await api.post('/api/v1/endpoint', { data }, token);

// Health check
const health = await api.healthCheck();
```

### Authentication

```typescript
import { AuthService } from '@/utils';

// Login
try {
  const response = await AuthService.login({
    email: 'user@example.com',
    password: 'password123'
  });
  console.log('Logged in:', response);
} catch (error) {
  console.error('Login failed:', error);
}

// Parent Signup
const authResponse = await AuthService.signupParent({
  email: 'parent@example.com',
  password: 'password123',
  full_name: 'John Doe'
});

// Student Signup
const studentResponse = await AuthService.signupStudent({
  email: 'student@example.com',
  password: 'password123',
  full_name: 'Jane Doe',
  invitation_code: 'ABC123'
});

// Get current user
const user = await AuthService.getCurrentUser();

// Check if authenticated
if (AuthService.isAuthenticated()) {
  // User is logged in
}

// Logout
AuthService.logout();
```

### Using in Components

```typescript
import { useState } from 'react';
import { AuthService, type LoginCredentials } from '@/utils';

function LoginForm() {
  const [credentials, setCredentials] = useState<LoginCredentials>({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await AuthService.login(credentials);
      // Redirect to dashboard or update app state
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
    </form>
  );
}
```

## API Endpoints

The backend API is available at `http://localhost:8000` with the following main endpoints:

- **Authentication**
  - `POST /api/v1/auth/login` - User login
  - `POST /api/v1/auth/signup/parent` - Parent signup
  - `POST /api/v1/auth/signup/student` - Student signup
  - `GET /api/v1/auth/me` - Get current user
  - `POST /api/v1/auth/refresh` - Refresh access token

- **Health Check**
  - `GET /api/v1/healthz` - API health status

For full API documentation, visit: http://localhost:8000/docs