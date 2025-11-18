
# Backend Development Plan

## Executive Summary

**What will be built:** A FastAPI backend for Emma Advisor, a college preparation guidance platform serving parents and students with personalized college matching, conversational AI onboarding, and a Family HQ command center.

**Why:** The frontend prototype currently uses dummy data. This backend will provide real data persistence, user authentication, college matching logic, and chat conversation management to enable a fully functional MVP.

**Constraints:**
- FastAPI 3.13 with async/await patterns
- MongoDB Atlas (cloud-hosted, no local instance)
- Python 3.13 runtime
- No Docker containers
- Manual testing after every task via frontend UI
- Single-branch Git workflow (`main` only)
- Per-task testing before sprint completion

**Dynamic Sprint Structure:** This plan includes S0 (setup) + S1 (auth) + 6 feature sprints (S2-S7) covering all frontend-visible functionality.

---

## In-Scope & Success Criteria

**In-Scope Features:**
- Parent account creation with phone verification
- Student account creation with email verification
- JWT-based authentication (signup, login, logout, token refresh)
- Parent conversational onboarding (Emma chat) with response persistence
- Student conversational onboarding with response persistence
- College matching based on user responses
- Family HQ data (monthly tasks, insider tips, college matches, secret formula)
- Soul Scan profile data (personality traits, learning style)
- Student invitation system (email/link-based)
- General chat with Emma (conversational AI simulation)
- Parent-student account linking
- Paywall/subscription status tracking

**Success Criteria:**
- All frontend features functional end-to-end with real backend data
- All task-level manual tests pass via UI interactions
- Each sprint's code committed and pushed to `main` after verification
- MongoDB Atlas connection stable and performant
- JWT authentication secure and working across all protected routes

---

## API Design

**Base Path:** `/api/v1`

**Error Envelope:** `{ "error": "message", "detail": "optional details" }`

### Authentication Endpoints

**POST /api/v1/auth/parent/signup**
- Purpose: Create parent account with phone number
- Request: `{ "phone": "+1234567890" }`
- Response: `{ "message": "Verification code sent", "user_id": "uuid" }`
- Validation: Phone format E.164, unique phone

**POST /api/v1/auth/parent/verify**
- Purpose: Verify phone code and complete parent signup
- Request: `{ "user_id": "uuid", "code": "123456", "first_name": "string", "last_name": "string", "email": "string", "password": "string" }`
- Response: `{ "access_token": "jwt", "refresh_token": "jwt", "user": {...} }`
- Validation: Code matches, password min 8 chars

**POST /api/v1/auth/student/signup**
- Purpose: Create student account via invitation
- Request: `{ "invite_code": "string", "first_name": "string", "last_name": "string", "email": "string", "password": "string" }`
- Response: `{ "message": "Verification code sent", "user_id": "uuid" }`
- Validation: Valid invite code, unique email

**POST /api/v1/auth/student/verify**
- Purpose: Verify email code and complete student signup
- Request: `{ "user_id": "uuid", "code": "123456" }`
- Response: `{ "access_token": "jwt", "refresh_token": "jwt", "user": {...} }`
- Validation: Code matches

**POST /api/v1/auth/login**
- Purpose: Login for both parent and student
- Request: `{ "email": "string", "password": "string" }`
- Response: `{ "access_token": "jwt", "refresh_token": "jwt", "user": {...} }`
- Validation: Credentials match

**POST /api/v1/auth/logout**
- Purpose: Invalidate refresh token
- Request: `{ "refresh_token": "jwt" }`
- Response: `{ "message": "Logged out successfully" }`
- Validation: Valid token

**POST /api/v1/auth/refresh**
- Purpose: Get new access token
- Request: `{ "refresh_token": "jwt" }`
- Response: `{ "access_token": "jwt" }`
- Validation: Valid refresh token

**GET /api/v1/auth/me**
- Purpose: Get current user profile
- Response: `{ "user": {...}, "role": "parent|student" }`
- Auth: Required

### Parent Endpoints

**POST /api/v1/parent/children**
- Purpose: Add child profile to parent account
- Request: `{ "first_name": "string", "last_name": "string", "grade": "string", "graduation_year": 2027 }`
- Response: `{ "child": {...} }`
- Auth: Required (parent)

**GET /api/v1/parent/children**
- Purpose: List all children linked to parent
- Response: `{ "children": [...] }`
- Auth: Required (parent)

**POST /api/v1/parent/chat/messages**
- Purpose: Save parent chat response
- Request: `{ "child_id": "uuid", "step": "anxiety|strengths|academic|priority", "response": "string" }`
- Response: `{ "message": {...} }`
- Auth: Required (parent)

**GET /api/v1/parent/chat/messages/:child_id**
- Purpose: Get parent chat history for child
- Response: `{ "messages": [...] }`
- Auth: Required (parent)

### Student Endpoints

**POST /api/v1/student/chat/messages**
- Purpose: Save student chat response
- Request: `{ "step": "help|class|gpa|vibe", "response": "string" }`
- Response: `{ "message": {...} }`
- Auth: Required (student)

**GET /api/v1/student/chat/messages**
- Purpose: Get student chat history
- Response: `{ "messages": [...] }`
- Auth: Required (student)

**POST /api/v1/student/soul-scan**
- Purpose: Save Soul Scan responses
- Request: `{ "responses": {...} }`
- Response: `{ "profile": {...} }`
- Auth: Required (student)

**GET /api/v1/student/soul-scan**
- Purpose: Get Soul Scan profile
- Response: `{ "profile": {...}, "completed": true }`
- Auth: Required (student)

### College Matching Endpoints

**GET /api/v1/colleges/matches**
- Purpose: Get personalized college matches
- Query: `?user_id=uuid&limit=10`
- Response: `{ "colleges": [...] }`
- Auth: Required
- Note: Matches based on chat responses and Soul Scan

**GET /api/v1/colleges/:id**
- Purpose: Get detailed college information
- Response: `{ "college": {...} }`
- Auth: Required

**POST /api/v1/colleges/saved**
- Purpose: Save/unsave college to favorites
- Request: `{ "college_id": "string", "action": "save|unsave" }`
- Response: `{ "saved": true }`
- Auth: Required

**GET /api/v1/colleges/saved**
- Purpose: Get user's saved colleges
- Response: `{ "colleges": [...] }`
- Auth: Required

### Family HQ Endpoints

**GET /api/v1/hq/tasks**
- Purpose: Get monthly tasks for current month
- Query: `?month=9` (0-indexed, optional)
- Response: `{ "month": "September", "tasks": [...] }`
- Auth: Required

**GET /api/v1/hq/insider-tips**
- Purpose: Get rotating insider tips
- Response: `{ "tips": [...] }`
- Auth: Required

**GET /api/v1/hq/secret-formula**
- Purpose: Get personalized secret formula items
- Response: `{ "formula": [...] }`
- Auth: Required

**GET /api/v1/hq/progress-pulse**
- Purpose: Get peer benchmarks (requires Soul Scan completion)
- Response: `{ "benchmarks": [...], "completed": true }`
- Auth: Required

### Invitation Endpoints

**POST /api/v1/invitations/create**
- Purpose: Parent creates student invitation
- Request: `{ "child_id": "uuid", "email": "optional" }`
- Response: `{ "invite_code": "string", "invite_link": "string" }`
- Auth: Required (parent)

**GET /api/v1/invitations/:code**
- Purpose: Validate invitation code
- Response: `{ "valid": true, "parent_name": "string", "child_name": "string" }`
- Auth: Not required

### Subscription Endpoints

**POST /api/v1/subscription/upgrade**
- Purpose: Simulate subscription upgrade
- Request: `{ "plan": "premium" }`
- Response: `{ "status": "active", "unlocked_at": "timestamp" }`
- Auth: Required (parent)

**GET /api/v1/subscription/status**
- Purpose: Check subscription status
- Response: `{ "status": "active|inactive", "plan": "free|premium" }`
- Auth: Required

### General Chat Endpoints

**POST /api/v1/chat/general**
- Purpose: Send message to Emma (general chat)
- Request: `{ "message": "string" }`
- Response: `{ "response": "string" }`
- Auth: Required
- Note: Simple keyword-based responses (no real AI)

### Health Check

**GET /api/v1/healthz**
- Purpose: Health check with DB ping
- Response: `{ "status": "ok", "database": "connected", "timestamp": "iso8601" }`
- Auth: Not required

---

## Data Model (MongoDB Atlas)

### users collection

**Fields:**
- `_id`: ObjectId (auto)
- `user_id`: String (UUID, unique, indexed)
- `role`: String (enum: "parent", "student")
- `first_name`: String (required)
- `last_name`: String (required)
- `email`: String (unique, indexed)
- `phone`: String (optional, unique for parents)
- `password_hash`: String (Argon2)
- `verified`: Boolean (default: false)
- `verification_code`: String (optional, expires)
- `verification_expires`: DateTime (optional)
- `subscription_status`: String (enum: "free", "premium", default: "free")
- `subscription_unlocked_at`: DateTime (optional)
- `created_at`: DateTime (auto)
- `updated_at`: DateTime (auto)

**Example:**
```json
{
  "_id": "ObjectId",
  "user_id": "uuid-v4",
  "role": "parent",
  "first_name": "Sarah",
  "last_name": "Johnson",
  "email": "sarah@example.com",
  "phone": "+12345678901",
  "password_hash": "argon2$...",
  "verified": true,
  "subscription_status": "premium",
  "subscription_unlocked_at": "2025-11-17T20:00:00Z",
  "created_at": "2025-11-17T19:00:00Z",
  "updated_at": "2025-11-17T20:00:00Z"
}
```

### children collection

**Fields:**
- `_id`: ObjectId (auto)
- `child_id`: String (UUID, unique, indexed)
- `parent_id`: String (UUID, indexed, references users.user_id)
- `student_id`: String (UUID, optional, references users.user_id)
- `first_name`: String (required)
- `last_name`: String (required)
- `grade`: String (e.g., "Junior")
- `graduation_year`: Integer (e.g., 2027)
- `created_at`: DateTime (auto)
- `updated_at`: DateTime (auto)

**Example:**
```json
{
  "_id": "ObjectId",
  "child_id": "uuid-v4",
  "parent_id": "parent-uuid",
  "student_id": "student-uuid",
  "first_name": "Alex",
  "last_name": "Johnson",
  "grade": "Junior",
  "graduation_year": 2027,
  "created_at": "2025-11-17T19:00:00Z",
  "updated_at": "2025-11-17T19:00:00Z"
}
```

### chat_messages collection

**Fields:**
- `_id`: ObjectId (auto)
- `message_id`: String (UUID, unique)
- `user_id`: String (UUID, indexed, references users.user_id)
- `child_id`: String (UUID, optional, for parent chats)
- `role`: String (enum: "parent", "student")
- `step`: String (e.g., "anxiety", "strengths", "help", "vibe")
- `response`: String (user's response)
- `created_at`: DateTime (auto)

**Example:**
```json
{
  "_id": "ObjectId",
  "message_id": "uuid-v4",
  "user_id": "parent-uuid",
  "child_id": "child-uuid",
  "role": "parent",
  "step": "anxiety",
  "response": "Finding right-fit schools",
  "created_at": "2025-11-17T19:05:00Z"
}
```

### colleges collection

**Fields:**
- `_id`: ObjectId (auto)
- `college_id`: String (unique, indexed)
- `name`: String (required)
- `slug`: String (for URLs)
- `image_url`: String (optional)
- `acceptance_rate`: String (e.g., "6%")
- `tuition`: String (e.g., "$63,450")
- `tagline`: String
- `parent_fit_reason`: String
- `student_fit_reason`: String
- `rich_media`: Object (youtube_tour, tiktok_pov, testimonial)
- `vibes`: Array[String]
- `academic_profiles`: Array[String]
- `priorities`: Array[String]
- `size`: String (e.g., "6,700 undergraduates")
- `location`: String (optional)
- `created_at`: DateTime (auto)

**Example:**
```json
{
  "_id": "ObjectId",
  "college_id": "duke",
  "name": "Duke University",
  "slug": "duke-university",
  "acceptance_rate": "6%",
  "tuition": "$63,450",
  "tagline": "Where ambition meets Southern charm",
  "parent_fit_reason": "Strong pre-med and research opportunities...",
  "student_fit_reason": "Good for curious thinkers...",
  "rich_media": {
    "youtube_tour": "https://youtube.com/...",
    "tiktok_pov": "https://tiktok.com/...",
    "testimonial": "https://example.com/..."
  },
  "vibes": ["Within 50 miles", "Top tier engineering program"],
  "academic_profiles": ["Strong academics", "Well-rounded"],
  "priorities": ["Career outcomes", "Research opportunities"],
  "size": "6,700 undergraduates"
}
```

### saved_colleges collection

**Fields:**
- `_id`: ObjectId (auto)
- `user_id`: String (UUID, indexed, references users.user_id)
- `college_id`: String (indexed, references colleges.college_id)
- `saved_at`: DateTime (auto)

**Example:**
```json
{
  "_id": "ObjectId",
  "user_id": "uuid-v4",
  "college_id": "duke",
  "saved_at": "2025-11-17T19:10:00Z"
}
```

### soul_scans collection

**Fields:**
- `_id`: ObjectId (auto)
- `user_id`: String (UUID, unique, indexed, references users.user_id)
- `personality_traits`: Array[Object] (label, icon, color)
- `learning_style`: String
- `motivations`: Array[String]
- `career_vibes`: Array[String]
- `completed`: Boolean (default: false)
- `completed_at`: DateTime (optional)
- `created_at`: DateTime (auto)
- `updated_at`: DateTime (auto)

**Example:**
```json
{
  "_id": "ObjectId",
  "user_id": "student-uuid",
  "personality_traits": [
    {"label": "curious", "icon": "Search", "color": "text-pink-600"},
    {"label": "analytical", "icon": "Brain", "color": "text-purple-600"}
  ],
  "learning_style": "Visual and hands-on",
  "motivations": ["Making an impact", "Solving problems"],
  "career_vibes": ["Technology", "Healthcare"],
  "completed": true,
  "completed_at": "2025-11-17T19:15:00Z",
  "created_at": "2025-11-17T19:00:00Z",
  "updated_at": "2025-11-17T19:15:00Z"
}
```

### invitations collection

**Fields:**
- `_id`: ObjectId (auto)
- `invite_code`: String (unique, indexed)
- `parent_id`: String (UUID, indexed, references users.user_id)
- `child_id`: String (UUID, indexed, references children.child_id)
- `email`: String (optional)
- `used`: Boolean (default: false)
- `used_by`: String (UUID, optional, references users.user_id)
- `used_at`: DateTime (optional)
- `expires_at`: DateTime (30 days from creation)
- `created_at`: DateTime (auto)

**Example:**
```json
{
  "_id": "ObjectId",
  "invite_code": "ABC123XYZ",
  "parent_id": "parent-uuid",
  "child_id": "child-uuid",
  "email": "alex@example.com",
  "used": false,
  "expires_at": "2025-12-17T19:00:00Z",
  "created_at": "2025-11-17T19:00:00Z"
}
```

### refresh_tokens collection

**Fields:**
- `_id`: ObjectId (auto)
- `token_id`: String (UUID, unique, indexed)
- `user_id`: String (UUID, indexed, references users.user_id)
- `token_hash`: String (hashed refresh token)
- `expires_at`: DateTime
- `revoked`: Boolean (default: false)
- `created_at`: DateTime (auto)

**Example:**
```json
{
  "_id": "ObjectId",
  "token_id": "uuid-v4",
  "user_id": "uuid-v4",
  "token_hash": "hash...",
  "expires_at": "2025-12-17T19:00:00Z",
  "revoked": false,
  "created_at": "2025-11-17T19:00:00Z"
}
```

---

## Frontend Audit & Feature Map

### Landing Screen (`/`)
- **Purpose:** Marketing landing page
- **Data Needed:** None (static content)
- **Backend:** None required
- **Auth:** Not required

### Parent Signup (`/signup`)
- **Purpose:** Parent enters phone number
- **Data Needed:** None initially
- **Backend:** `POST /api/v1/auth/parent/signup`
- **Auth:** Not required

### Parent Verify (`/verify`)
- **Purpose:** Parent enters verification code and account details
- **Data Needed:** Verification code validation
- **Backend:** `POST /api/v1/auth/parent/verify`
- **Auth:** Not required (creates auth)

### Parent Account (`/account`)
- **Purpose:** Parent enters account details (first name, last name, email, password)
- **Data Needed:** None (form only)
- **Backend:** Part of verify flow
- **Auth:** Not required (pre-auth)

### Add Child (`/add-child`)
- **Purpose:** Parent adds child profile
- **Data Needed:** None initially
- **Backend:** `POST /api/v1/parent/children`
- **Auth:** Required (parent)

### Parent Chat (`/chat`)
- **Purpose:** Parent conversational onboarding with Emma
- **Data Needed:** Chat history, college matches
- **Backend:** `POST /api/v1/parent/chat/messages`, `GET /api/v1/colleges/matches`
- **Auth:** Required (parent)

### HQ Preview (`/hq-preview`)
- **Purpose:** Blurred preview of Family HQ modules
- **Data Needed:** Sample data (can be static or from backend)
- **Backend:** `GET /api/v1/hq/tasks`, `GET /api/v1/hq/insider-tips` (optional)
- **Auth:** Required (parent)

### Paywall (`/paywall`)
- **Purpose:** Subscription upgrade screen
- **Data Needed:** None (static content)
- **Backend:** `POST /api/v1/subscription/upgrade`
- **Auth:** Required (parent)

### Invite Student (`/invite-student`)
- **Purpose:** Parent invites student via email or link
- **Data Needed:** Invitation creation
- **Backend:** `POST /api/v1/invitations/create`
- **Auth:** Required (parent)

### Student Join (`/student/join`)
- **Purpose:** Student landing page from invitation
- **Data Needed:** Invitation validation
- **Backend:** `GET /api/v1/invitations/:code`
- **Auth:** Not required

### Student Signup (`/student/signup`)
- **Purpose:** Student enters account details
- **Data Needed:** Invitation code validation
- **Backend:** `POST /api/v1/auth/student/signup`
- **Auth:** Not required

### Student Verify (`/student/verify`)
- **Purpose:** Student enters verification code
- **Data Needed:** Verification code validation
- **Backend:** `POST /api/v1/auth/student/verify`
- **Auth:** Not required (creates auth)

### Student Chat (`/student/chat`)
- **Purpose:** Student conversational onboarding with Emma
- **Data Needed:** Chat history, college matches
- **Backend:** `POST /api/v1/student/chat/messages`, `GET /api/v1/colleges/matches`
- **Auth:** Required (student)

### Family HQ (`/hq`)
- **Purpose:** Main dashboard with all modules
- **Data Needed:** Monthly tasks, college matches, secret formula, insider tips, progress pulse
- **Backend:** `GET /api/v1/hq/tasks`, `GET /api/v1/colleges/matches`, `GET /api/v1/hq/secret-formula`, `GET /api/v1/hq/insider-tips`, `GET /api/v1/hq/progress-pulse`
- **Auth:** Required (parent or student)

### General Chat (`/general-chat`)
- **Purpose:** Open-ended chat with Emma
- **Data Needed:** Chat history, responses
- **Backend:** `POST /api/v1/chat/general`
- **Auth:** Required (parent or student)

---

## Configuration & ENV Vars

**Core Environment Variables:**
- `APP_ENV` — Environment (development, production)
- `PORT` — HTTP port (default: 8000)
- `MONGODB_URI` — MongoDB Atlas connection string (required)
- `JWT_SECRET` — Secret key for JWT signing (required, min 32 chars)
- `JWT_ACCESS_EXPIRES_IN` — Access token expiry in seconds (default: 900 = 15 min)
- `JWT_REFRESH_EXPIRES_IN` — Refresh token expiry in seconds (default: 2592000 = 30 days)
- `CORS_ORIGINS` — Comma-separated allowed frontend URLs (e.g., `http://localhost:5173,https://app.emma-advisor.com`)
- `VERIFICATION_CODE_EXPIRES_IN` — Verification code expiry in seconds (default: 600 = 10 min)

**Optional:**
- `LOG_LEVEL` — Logging level (default: INFO)
- `RATE_LIMIT_PER_MINUTE` — API rate limit (default: 60)

---

## Background Work

**Not Required:** All operations are synchronous and complete within request/response cycle. No background tasks, queues, or async workers needed for MVP.

---

## Integrations

**Not Required:** No external integrations for MVP. All features use internal logic and data.

**Future Considerations (Out of Scope):**
- Real SMS verification (Twilio)
- Real email sending (SendGrid)
- Payment processing (Stripe)
- AI chat (OpenAI API)

---

## Testing Strategy (Manual via Frontend)

**Validation Method:** All testing performed through frontend UI interactions.

**Per-Task Testing:**
- After completing each task, manually test via frontend
- Verify expected behavior matches acceptance criteria
- If test fails, fix issue and retest before proceeding
- Only mark task complete after successful manual test

**Per-Sprint Testing:**
- After all tasks in sprint pass individual tests, perform end-to-end sprint validation
- Test complete user flows for sprint features
- If any issues found, fix and retest
- Only commit and push to `main` after all sprint tests pass

**Test Documentation:**
- Each task includes:
  - **Manual Test Step:** Exact UI action + expected result
  - **User Test Prompt:** Copy-paste friendly instruction for testing

---

## S0 – Environment Setup & Frontend Connection

**Objectives:**
- Create FastAPI project structure with `/api/v1` base path
- Connect to MongoDB Atlas using Motor (async driver)
- Implement `/healthz` endpoint with DB ping
- Enable CORS for frontend
- Initialize Git repo with single `main` branch
- Create `.gitignore` at root
- Push initial code to GitHub

**User Stories:**
- As a developer, I need a working FastAPI skeleton so I can build features
- As a developer, I need MongoDB Atlas connection so I can persist data
- As a developer, I need CORS enabled so frontend can call backend
- As a developer, I need Git initialized so I can version control code

**Tasks:**

1. **Create FastAPI project structure**
   - Create `backend/` directory at project root
   - Create `backend/main.py` with FastAPI app
   - Create `backend/requirements.txt` with dependencies: `fastapi`, `uvicorn[standard]`, `motor`, `pydantic`, `pydantic-settings`, `python-jose[cryptography]`, `passlib[argon2]`, `python-multipart`
   - Create `backend/.env.example` with all required env vars
   - Create `backend/config.py` for settings management using Pydantic BaseSettings
   - Manual Test Step: Run `uvicorn main:app --reload` → server starts on port 8000
   - User Test Prompt: "Start the backend with `uvicorn main:app --reload` and confirm it runs without errors."

2. **Implement MongoDB Atlas connection**
   - Create `backend/database.py` with Motor async client
   - Add connection string from `.env` file
   - Implement connection initialization and shutdown handlers
   - Add database ping function
   - Manual Test Step: Start backend → check logs for "Connected to MongoDB Atlas"
   - User Test Prompt: "Start the backend and verify the logs show successful MongoDB Atlas connection."

3. **Create `/api/v1/healthz` endpoint**
   - Create `backend/routers/health.py`
   - Implement GET endpoint that pings database
   - Return JSON: `{ "status": "ok", "database": "connected", "timestamp": "iso8601" }`
   - Manual Test Step: Open browser → navigate to `http://localhost:8000/api/v1/healthz` → see 200 OK with JSON response
   - User Test Prompt: "Open `http://localhost:8000/api/v1/healthz` in your browser and confirm you see a JSON response with status 'ok' and database 'connected'."

4. **Enable CORS for frontend**
   - Add `fastapi.middleware.cors.CORSMiddleware` to app
   - Configure allowed origins from `CORS_ORIGINS` env var
   - Allow credentials, all methods, all headers
   - Manual Test Step: Start frontend → open Network tab → make API call → verify no CORS errors
   - User Test Prompt: "Start both backend and frontend, then open the frontend in your browser. Check the Network tab and confirm there are no CORS errors when the frontend makes API calls."

5. **Initialize Git and push to GitHub**
   - Run `git init` at project root (not in backend/)
   - Create `.gitignore` at root with: `__pycache__/`, `.env`, `*.pyc`, `.DS_Store`, `node_modules/`, `.vscode/`, `*.log`
   - Set default branch to `main`: `git branch -M main`
   - Add all files: `git add .`
   - Commit: `git commit -m "Initial backend setup with FastAPI and MongoDB Atlas"`
   - Create GitHub repo and push: `git remote add origin <url>` then `git push -u origin main`
   - Manual Test Step: Visit GitHub repo → verify code is pushed to `main` branch
   - User Test Prompt: "Visit your GitHub repository and confirm the backend code is visible on the `main` branch."

**Definition of Done:**
- Backend runs locally on port 8000
- `/api/v1/healthz` returns 200 OK with DB status
- MongoDB Atlas connection successful
- CORS enabled for frontend
- Git repo initialized with `main` branch
- Code pushed to GitHub

**Post-Sprint:**
- Commit all changes: `git add . && git commit -m "S0: Environment setup complete"`
- Push to main: `git push origin main`

---

## S1 – Basic Auth (Signup / Login / Logout)

**Objectives:**
- Implement JWT-based authentication for parents and students
- Create signup flows with verification codes
- Implement login and logout endpoints
- Protect one test route to verify auth works

**User Stories:**
- As a parent, I can sign up with my phone number so I can create an account
- As a parent, I can verify my phone with a code so my account is activated
- As a student, I can sign up with an invitation code so I can join my parent's family
- As a user, I can log in with email/password so I can access my account
- As a user, I can log out so my session is terminated

**Tasks:**

1. **Create users collection and Pydantic models**
   - Create `backend/models/user.py` with User model (all fields from data model)
   - Create Pydantic schemas for requests/responses
   - Add password hashing utilities using Argon2
   - Manual Test Step: Run backend → no errors on startup
   - User Test Prompt: "Start the backend and confirm it runs without errors after adding user models."

2. **Implement parent signup (phone + verification)**
   - Create `backend/routers/auth.py`
   - Implement `POST /api/v1/auth/parent/signup`
   - Generate 6-digit verification code
   - Store user with `verified=false` and code in database
   - Return user_id and success message
   - Manual Test Step: Use frontend `/signup` → enter phone → see "Verification code sent" message
   - User Test Prompt: "Go to the signup page, enter a phone number, and confirm you see a success message."

3. **Implement parent verification and account completion**
   - Implement `POST /api/v1/auth/parent/verify`
   - Validate verification code and expiry
   - Update user with account details and set `verified=true`
   - Generate JWT access and refresh tokens
   - Return tokens and user object
   - Manual Test Step: Use frontend `/verify` → enter code and details → redirected to `/account` → then to `/add-child`
   - User Test Prompt: "Complete the verification flow by entering the code (use '123456' for testing) and your account details. Confirm you're redirected to add a child."

4. **Implement student signup (invitation-based)**
   - Create `backend/models/invitation.py` and collection
   - Implement `POST /api/v1/auth/student/signup`
   - Validate invite code exists and not used
   - Generate email verification code
   - Store student user with `verified=false`
   - Return user_id and success message
   - Manual Test Step: Use frontend `/student/signup` → enter invite code and details → see "Verification code sent"
   - User Test Prompt: "Go to student signup, enter an invitation code (create one first as a parent), and confirm you see a verification message."

5. **Implement student verification**
   - Implement `POST /api/v1/auth/student/verify`
   - Validate verification code
   - Set `verified=true`
 and link to parent via invitation
   - Update invitation as `used=true`
   - Generate JWT tokens
   - Return tokens and user object
   - Manual Test Step: Use frontend `/student/verify` → enter code → redirected to `/student/chat`
   - User Test Prompt: "Complete student verification by entering the code (use '123456' for testing). Confirm you're redirected to the student chat."

6. **Implement login endpoint**
   - Implement `POST /api/v1/auth/login`
   - Validate email and password (works for both parent and student)
   - Generate JWT tokens
   - Return tokens and user object with role
   - Manual Test Step: Use frontend login → enter credentials → redirected to appropriate dashboard
   - User Test Prompt: "Log in with your email and password. Confirm you're redirected to the correct dashboard based on your role."

7. **Implement logout endpoint**
   - Implement `POST /api/v1/auth/logout`
   - Revoke refresh token in database
   - Return success message
   - Manual Test Step: Click logout in frontend → token cleared → redirected to landing page
   - User Test Prompt: "Click the logout button and confirm you're redirected to the landing page and cannot access protected pages."

8. **Implement token refresh endpoint**
   - Implement `POST /api/v1/auth/refresh`
   - Validate refresh token
   - Generate new access token
   - Return new access token
   - Manual Test Step: Wait 15+ minutes → make API call → token auto-refreshes → request succeeds
   - User Test Prompt: "After logging in, wait 15 minutes and try to navigate to a protected page. Confirm the token refreshes automatically and you stay logged in."

9. **Implement GET /api/v1/auth/me endpoint**
   - Create JWT authentication dependency
   - Implement `GET /api/v1/auth/me`
   - Return current user profile and role
   - Manual Test Step: Log in → navigate to any page → user info displays correctly
   - User Test Prompt: "Log in and navigate to your dashboard. Confirm your name and role display correctly."

10. **Protect one test route**
    - Add auth dependency to `/api/v1/auth/me`
    - Test that unauthenticated requests return 401
    - Test that authenticated requests return user data
    - Manual Test Step: Access `/api/v1/auth/me` without login → 401 error; with login → user data
    - User Test Prompt: "Try accessing a protected page without logging in. Confirm you're redirected to login. Then log in and confirm you can access the page."

**Definition of Done:**
- Parent signup and verification flow works end-to-end
- Student signup and verification flow works end-to-end
- Login works for both parent and student
- Logout invalidates session
- Token refresh works automatically
- Protected routes require authentication

**Post-Sprint:**
- Commit all changes: `git add . && git commit -m "S1: Authentication complete"`
- Push to main: `git push origin main`

---

## S2 – Parent Onboarding & Child Management

**Objectives:**
- Implement child profile creation
- Save parent chat responses
- Retrieve chat history

**User Stories:**
- As a parent, I can add my child's profile so the system knows who I'm planning for
- As a parent, I can answer Emma's questions so the system understands my priorities
- As a parent, I can see my previous chat responses so I know what I've shared

**Tasks:**

1. **Create children collection and models**
   - Create `backend/models/child.py` with Child model
   - Create Pydantic schemas for requests/responses
   - Manual Test Step: Run backend → no errors
   - User Test Prompt: "Start the backend and confirm it runs without errors after adding child models."

2. **Implement POST /api/v1/parent/children**
   - Create `backend/routers/parent.py`
   - Implement endpoint to add child profile
   - Link child to authenticated parent
   - Return child object
   - Manual Test Step: Use frontend `/add-child` → enter child details → see success → redirected to `/chat`
   - User Test Prompt: "Add a child profile with name 'Alex', grade 'Junior', and graduation year 2027. Confirm you're redirected to the chat page."

3. **Implement GET /api/v1/parent/children**
   - Implement endpoint to list all children for parent
   - Return array of child objects
   - Manual Test Step: Refresh page → child profile persists and displays
   - User Test Prompt: "Refresh the page after adding a child. Confirm the child's information is still displayed."

4. **Create chat_messages collection and models**
   - Create `backend/models/chat_message.py` with ChatMessage model
   - Create Pydantic schemas
   - Manual Test Step: Run backend → no errors
   - User Test Prompt: "Start the backend and confirm it runs without errors after adding chat message models."

5. **Implement POST /api/v1/parent/chat/messages**
   - Create `backend/routers/chat.py`
   - Implement endpoint to save parent chat response
   - Store step (anxiety, strengths, academic, priority) and response
   - Link to child_id
   - Return message object
   - Manual Test Step: Use frontend `/chat` → answer questions → responses saved
   - User Test Prompt: "Go through the parent chat flow and answer all questions. Confirm each response is saved (check by refreshing the page)."

6. **Implement GET /api/v1/parent/chat/messages/:child_id**
   - Implement endpoint to retrieve chat history
   - Return messages in chronological order
   - Manual Test Step: Refresh chat page → previous responses display
   - User Test Prompt: "After completing the chat, refresh the page. Confirm your previous responses are displayed."

**Definition of Done:**
- Parent can add child profile
- Parent can view all children
- Parent chat responses are saved
- Parent can retrieve chat history

**Post-Sprint:**
- Commit all changes: `git add . && git commit -m "S2: Parent onboarding complete"`
- Push to main: `git push origin main`

---

## S3 – Student Onboarding & Invitations

**Objectives:**
- Implement student invitation creation
- Save student chat responses
- Link student to parent account

**User Stories:**
- As a parent, I can invite my student so they can join the platform
- As a student, I can answer Emma's questions so the system understands my preferences
- As a student, I can see my chat history so I know what I've shared

**Tasks:**

1. **Implement POST /api/v1/invitations/create**
   - Create `backend/routers/invitations.py`
   - Generate unique invite code (8 chars alphanumeric)
   - Store invitation with parent_id and child_id
   - Set expiry to 30 days
   - Return invite code and link
   - Manual Test Step: Use frontend `/invite-student` → enter email → invitation created → code displayed
   - User Test Prompt: "Go to the invite student page and create an invitation. Confirm you see an invitation code and link."

2. **Implement GET /api/v1/invitations/:code**
   - Implement endpoint to validate invitation
   - Check if code exists, not used, and not expired
   - Return parent name and child name
   - Manual Test Step: Use frontend `/student/join` with invite link → see parent and child names
   - User Test Prompt: "Click the invitation link and confirm you see the parent's name and child's name on the join page."

3. **Implement POST /api/v1/student/chat/messages**
   - Implement endpoint to save student chat response
   - Store step (help, class, gpa, vibe) and response
   - Link to authenticated student user
   - Return message object
   - Manual Test Step: Use frontend `/student/chat` → answer questions → responses saved
   - User Test Prompt: "Go through the student chat flow and answer all questions. Confirm each response is saved."

4. **Implement GET /api/v1/student/chat/messages**
   - Implement endpoint to retrieve student chat history
   - Return messages in chronological order
   - Manual Test Step: Refresh chat page → previous responses display
   - User Test Prompt: "After completing the student chat, refresh the page. Confirm your previous responses are displayed."

5. **Update child record with student_id after signup**
   - Modify student verification to link student_id to child record
   - Update children collection with student_id
   - Manual Test Step: Parent views children → sees student is linked
   - User Test Prompt: "As a parent, view your children list after the student has signed up. Confirm the student is linked to the child profile."

**Definition of Done:**
- Parent can create student invitation
- Student can validate invitation code
- Student chat responses are saved
- Student is linked to parent's child record

**Post-Sprint:**
- Commit all changes: `git add . && git commit -m "S3: Student onboarding complete"`
- Push to main: `git push origin main`

---

## S4 – College Matching & Saved Colleges

**Objectives:**
- Seed colleges collection with dummy data
- Implement college matching logic
- Implement save/unsave functionality
- Return personalized college matches

**User Stories:**
- As a user, I can see personalized college matches so I know which schools fit me
- As a user, I can save colleges to favorites so I can track schools I'm interested in
- As a user, I can view my saved colleges so I can review my list

**Tasks:**

1. **Create colleges collection and seed data**
   - Create `backend/models/college.py` with College model
   - Create `backend/scripts/seed_colleges.py` to populate database
   - Add 3 colleges from frontend dummy data (Duke, Vanderbilt, Boston College)
   - Run seed script to populate database
   - Manual Test Step: Check MongoDB Atlas → verify 3 colleges exist
   - User Test Prompt: "Check your MongoDB Atlas dashboard and confirm you see 3 colleges in the colleges collection."

2. **Implement GET /api/v1/colleges/matches**
   - Create `backend/routers/colleges.py`
   - Implement basic matching logic based on chat responses
   - For MVP: return all colleges (matching logic can be simple)
   - Support limit query parameter (default: 10)
   - Return array of college objects
   - Manual Test Step: Use frontend `/chat` → complete onboarding → see 3 college cards
   - User Test Prompt: "Complete the onboarding chat and confirm you see 3 college match cards at the end."

3. **Implement GET /api/v1/colleges/:id**
   - Implement endpoint to get single college details
   - Return full college object with all fields
   - Manual Test Step: Click college card → see full details
   - User Test Prompt: "Click on a college card and confirm you see all the college details."

4. **Create saved_colleges collection and models**
   - Create `backend/models/saved_college.py` with SavedCollege model
   - Create Pydantic schemas
   - Manual Test Step: Run backend → no errors
   - User Test Prompt: "Start the backend and confirm it runs without errors after adding saved college models."

5. **Implement POST /api/v1/colleges/saved**
   - Implement endpoint to save/unsave college
   - Check action parameter (save or unsave)
   - Add or remove from saved_colleges collection
   - Return saved status
   - Manual Test Step: Click heart icon on college card → heart fills → click again → heart empties
   - User Test Prompt: "Click the heart icon on a college card to save it. Confirm the heart fills. Click again to unsave and confirm the heart empties."

6. **Implement GET /api/v1/colleges/saved**
   - Implement endpoint to get user's saved colleges
   - Join with colleges collection to get full details
   - Return array of saved college objects
   - Manual Test Step: Navigate to saved colleges view → see saved colleges
   - User Test Prompt: "After saving some colleges, navigate to your saved colleges list and confirm they appear."

**Definition of Done:**
- Colleges collection seeded with 3 colleges
- College matching returns personalized results
- Users can save and unsave colleges
- Users can view saved colleges list

**Post-Sprint:**
- Commit all changes: `git add . && git commit -m "S4: College matching complete"`
- Push to main: `git push origin main`

---

## S5 – Family HQ Data

**Objectives:**
- Implement monthly tasks endpoint
- Implement insider tips endpoint
- Implement secret formula endpoint
- Implement progress pulse endpoint (with Soul Scan dependency)

**User Stories:**
- As a user, I can see my monthly tasks so I know what to focus on
- As a user, I can see insider tips so I learn expert advice
- As a user, I can see my secret formula so I understand what colleges look for
- As a user, I can see progress pulse after completing Soul Scan so I know where I stand

**Tasks:**

1. **Implement GET /api/v1/hq/tasks**
   - Create `backend/routers/hq.py`
   - Return monthly tasks for specified month (default: current month)
   - Use static data structure matching frontend monthlyTasks
   - Support month query parameter (0-11)
   - Return month name and tasks array
   - Manual Test Step: Navigate to `/hq` → see 2 tasks for current month
   - User Test Prompt: "Go to the Family HQ page and confirm you see 2 tasks for the current month."

2. **Navigate between months**
   - Test month navigation with query parameter
   - Manual Test Step: Click prev/next month arrows → tasks update
   - User Test Prompt: "Click the left and right arrows to navigate between months. Confirm the tasks update for each month."

3. **Implement GET /api/v1/hq/insider-tips**
   - Return array of insider tips
   - Use static data matching frontend insiderTips
   - Return all tips (frontend handles rotation)
   - Manual Test Step: Navigate to `/hq` → see insider tip at bottom
   - User Test Prompt: "Go to the Family HQ page and confirm you see an insider tip at the bottom."

4. **Implement GET /api/v1/hq/secret-formula**
   - Return secret formula items (Brainpower, Impact, Narrative)
   - Use static structure matching frontend
   - Return array of formula objects
   - Manual Test Step: Navigate to `/hq` → see 3 secret formula cards
   - User Test Prompt: "Go to the Family HQ page and confirm you see 3 secret formula cards (Brainpower, Impact, Narrative)."

5. **Create soul_scans collection and models**
   - Create `backend/models/soul_scan.py` with SoulScan model
   - Create Pydantic schemas
   - Manual Test Step: Run backend → no errors
   - User Test Prompt: "Start the backend and confirm it runs without errors after adding Soul Scan models."

6. **Implement POST /api/v1/student/soul-scan**
   - Create endpoint to save Soul Scan responses
   - Store personality traits, learning style, motivations, career vibes
   - Set completed=true and completed_at timestamp
   - Return profile object
   - Manual Test Step: Complete Soul Scan in frontend → data saved
   - User Test Prompt: "Complete the Soul Scan questionnaire and confirm you see a completion message."

7. **Implement GET /api/v1/student/soul-scan**
   - Return Soul Scan profile for authenticated student
   - Include completed status
   - Manual Test Step: Navigate to Soul Scan view → see saved profile
   - User Test Prompt: "After completing Soul Scan, navigate to your profile and confirm your personality traits are displayed."

8. **Implement GET /api/v1/hq/progress-pulse**
   - Return peer benchmarks if Soul Scan completed
   - Return locked status if not completed
   - Use static benchmark data for MVP
   - Manual Test Step: Navigate to `/hq` → see locked progress pulse → complete Soul Scan → see unlocked benchmarks
   - User Test Prompt: "Go to Family HQ and confirm the Progress Pulse section is locked. Complete Soul Scan, then return to HQ and confirm the section is now unlocked with benchmark data."

**Definition of Done:**
- Monthly tasks display correctly with navigation
- Insider tips display correctly
- Secret formula displays correctly
- Soul Scan can be completed and saved
- Progress pulse unlocks after Soul Scan completion

**Post-Sprint:**
- Commit all changes: `git add . && git commit -m "S5: Family HQ data complete"`
- Push to main: `git push origin main`

---

## S6 – Subscription & Paywall

**Objectives:**
- Implement subscription status tracking
- Implement upgrade simulation
- Protect premium features

**User Stories:**
- As a parent, I can upgrade to premium so I can unlock all features
- As a parent, I can see my subscription status so I know what I have access to
- As a user, I cannot access premium features without upgrading

**Tasks:**

1. **Implement POST /api/v1/subscription/upgrade**
   - Create `backend/routers/subscription.py`
   - Update user's subscription_status to "premium"
   - Set subscription_unlocked_at timestamp
   - Return updated status
   - Manual Test Step: Use frontend `/paywall` → click upgrade → status changes to premium
   - User Test Prompt: "Go to the paywall page and click 'Upgrade to Continue'. Confirm you see a success message and are redirected."

2. **Implement GET /api/v1/subscription/status**
   - Return current user's subscription status
   - Include plan (free or premium) and status (active or inactive)
   - Manual Test Step: Check subscription status → see "premium" after upgrade
   - User Test Prompt: "After upgrading, check your account settings and confirm your subscription shows as 'premium'."

3. **Add subscription check to Family HQ endpoints**
   - Modify `/api/v1/hq/*` endpoints to check subscription
   - Return limited data for free users
   - Return full data for premium users
   - Manual Test Step: Access HQ before upgrade → see preview; after upgrade → see full content
   - User Test Prompt: "Before upgrading, go to Family HQ and confirm you see a preview. After upgrading, confirm you see full content."

4. **Add subscription check to invitation creation**
   - Modify `/api/v1/invitations/create` to require premium
   - Return 403 error if user is not premium
   - Manual Test Step: Try to invite student before upgrade → blocked; after upgrade → allowed
   - User Test Prompt: "Try to invite a student before upgrading. Confirm you're prompted to upgrade. After upgrading, confirm you can create an invitation."

**Definition of Done:**
- Parent can upgrade to premium
- Subscription status is tracked and returned
- Premium features are protected
- Free users see limited content

**Post-Sprint:**
- Commit all changes: `git add . && git commit -m "S6: Subscription system complete"`
- Push to main: `git push origin main`

---

## S7 – General Chat with Emma

**Objectives:**
- Implement general chat endpoint
- Return keyword-based responses
- Save chat history

**User Stories:**
- As a user, I can chat with Emma about any college topic so I can get guidance
- As a user, I can see my chat history so I can review previous conversations

**Tasks:**

1. **Create general_chat_messages collection and models**
   - Create `backend/models/general_chat.py` with GeneralChatMessage model
   - Create Pydantic schemas
   - Manual Test Step: Run backend → no errors
   - User Test Prompt: "Start the backend and confirm it runs without errors after adding general chat models."

2. **Implement POST /api/v1/chat/general**
   - Create endpoint to handle general chat messages
   - Implement keyword-based response logic (matching frontend)
   - Save user message and Emma response to database
   - Return Emma's response
   - Manual Test Step: Use frontend `/general-chat` → send message → get response
   - User Test Prompt: "Go to the general chat page and send a message like 'Tell me about college essays'. Confirm you receive a relevant response from Emma."

3. **Implement GET /api/v1/chat/general**
   - Return chat history for authenticated user
   - Return messages in chronological order
   - Include both user and Emma messages
   - Manual Test Step: Refresh chat page → previous messages display
   - User Test Prompt: "After chatting with Emma, refresh the page. Confirm your previous conversation is displayed."

4. **Test various chat topics**
   - Test college matching keywords
   - Test essay keywords
   - Test timeline keywords
   - Test financial aid keywords
   - Test campus visit keywords
   - Manual Test Step: Send messages with different keywords → get appropriate responses
   - User Test Prompt: "Try asking Emma about different topics (colleges, essays, timeline, financial aid, visits). Confirm you get relevant responses for each topic."

**Definition of Done:**
- General chat endpoint works
- Keyword-based responses return correctly
- Chat history is saved and retrieved
- Multiple topics are supported

**Post-Sprint:**
- Commit all changes: `git add . && git commit -m "S7: General chat complete"`
- Push to main: `git push origin main`

---

## Final Validation & Deployment Readiness

**Post-Development Checklist:**

1. **End-to-End Testing**
   - Complete parent signup → child addition → chat → college matches → HQ preview → paywall → upgrade → invite student
   - Complete student signup → chat → college matches → Soul Scan → HQ access
   - Test general chat with various topics
   - Test save/unsave colleges
   - Test logout and login
   - Manual Test Step: Run through complete user journey for both parent and student
   - User Test Prompt: "Complete the entire user journey from signup to using all features. Confirm everything works smoothly."

2. **Error Handling Verification**
   - Test invalid credentials
   - Test expired verification codes
   - Test invalid invitation codes
   - Test unauthorized access to protected routes
   - Manual Test Step: Try various error scenarios → see appropriate error messages
   - User Test Prompt: "Try logging in with wrong credentials, using an expired code, and accessing protected pages without auth. Confirm you see appropriate error messages."

3. **Data Persistence Verification**
   - Restart backend → verify data persists
   - Check MongoDB Atlas → verify all collections populated
   - Manual Test Step: Restart backend → log in → see all previous data
   - User Test Prompt: "Restart the backend server and log back in. Confirm all your previous data (profile, chat history, saved colleges) is still there."

4. **Performance Check**
   - Test with multiple users
   - Check response times
   - Verify no memory leaks
   - Manual Test Step: Create multiple accounts → use simultaneously → no slowdowns
   - User Test Prompt: "Create 2-3 test accounts and use them simultaneously. Confirm the app remains responsive."

5. **Security Verification**
   - Verify passwords are hashed
   - Verify JWTs are signed correctly
   - Verify refresh tokens are revoked on logout
   - Manual Test Step: Check database → passwords are hashed, not plain text
   - User Test Prompt: "Check your MongoDB Atlas database and confirm passwords are stored as hashes, not plain text."

6. **Documentation**
   - Update README with setup instructions
   - Document all environment variables
   - Document API endpoints
   - Manual Test Step: Follow README → successfully set up project
   - User Test Prompt: "Follow the README instructions to set up the project from scratch. Confirm all steps work correctly."

**Final Commit:**
- `git add . && git commit -m "Backend MVP complete - all features tested and working"`
- `git push origin main`

---

## Appendix: Quick Reference

### Common Commands

**Start Backend:**
```bash
cd backend
uvicorn main:app --reload
```

**Install Dependencies:**
```bash
cd backend
pip install -r requirements.txt
```

**Seed Colleges:**
```bash
cd backend
python scripts/seed_colleges.py
```

**Git Workflow:**
```bash
git add .
git commit -m "Sprint X: Feature complete"
git push origin main
```

### Environment Variables Template

```env
APP_ENV=development
PORT=8000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/emma_advisor?retryWrites=true&w=majority
JWT_SECRET=your-secret-key-min-32-chars-long-change-in-production
JWT_ACCESS_EXPIRES_IN=900
JWT_REFRESH_EXPIRES_IN=2592000
CORS_ORIGINS=http://localhost:5173,http://localhost:3000
VERIFICATION_CODE_EXPIRES_IN=600
LOG_LEVEL=INFO
```

### Testing Verification Codes

For development, use hardcoded code: `123456`

### MongoDB Atlas Collections

- `users` - Parent and student accounts
- `children` - Child profiles linked to parents
- `chat_messages` - Onboarding chat responses
- `colleges` - College data
- `saved_colleges` - User's saved colleges
- `soul_scans` - Student personality profiles
- `invitations` - Student invitation codes
- `refresh_tokens` - JWT refresh tokens
- `general_chat_messages` - General chat history

---

**END OF BACKEND DEVELOPMENT PLAN**