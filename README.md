# Collaborative Code Review Platform

A **Node.js + TypeScript API** for collaborative code reviews.  
This platform allows developers and teams to upload code, request feedback, comment inline, and track review workflows with real-time notifications.

---

## 📌 Features

### Authentication & User Management
- User registration and login
- JWT authentication
- Role-based access control (Submitter & Reviewer)
- Profile management (CRUD)

### Projects / Repositories
- Create and manage projects
- Assign and remove project members
- List all projects for a user

### Code Submissions
- Create, view, update, and delete code submissions
- Associate submissions with a project
- Track submission status: `pending`, `in_review`, `approved`, `changes_requested`

### Comments & Review Workflow
- Add inline or general comments to submissions
- Reviewers can approve or request changes
- Track review history per submission
- Submitters cannot comment (role-based permissions)

### Notifications
- User activity feed
- Real-time updates using WebSockets

### Analytics / Stats
- Project-level statistics:
  - Average review time
  - Percentage of submissions approved vs rejected
  - Reviewer activity
  - Submission with the most comments

---

## 🛠️ Tech Stack
- **Backend:** Node.js, Express, TypeScript
- **Database:** PostgreSQL
- **Authentication:** JWT
- **Realtime:** Socket.IO
- **Testing / API Client:** Postman

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/<repo-name>.git
cd code-review-platform
2. Install dependencies
bash
Copy code
npm install
3. Create PostgreSQL database
Open pgAdmin or psql and run:

sql
Copy code
CREATE DATABASE code_review_db;
4. Load database schema
Using pgAdmin → Query Tool → open database/schema.sql → Execute (F5)

(Optional) Load sample data: database/seed.sql → Execute (F5)

5. Configure environment variables
Copy .env.example to .env and update values:

ini
Copy code
PORT=5000
DB_USER=postgres
DB_PASSWORD=your_db_password_here
DB_HOST=localhost
DB_NAME=code_review_db
DB_PORT=5432
JWT_SECRET=supersecretkey
6. Run the project
bash
Copy code
npm run dev
The API will be available at: http://localhost:5000

📬 ##API Endpoints Overview
Authentication
POST /api/auth/register → Register user

POST /api/auth/login → Login and get JWT

Users
GET /api/users/:id → Get user profile

PUT /api/users/:id → Update user profile

Projects
POST /api/projects → Create project

GET /api/projects → List all projects

POST /api/projects/:id/members → Add member

DELETE /api/projects/:id/members/:userId → Remove member

Submissions
POST /api/submissions → Create submission

GET /api/projects/:id/submissions → List submissions by project

GET /api/submissions/:id → Get a single submission

PATCH /api/submissions/:id/status → Update submission status

DELETE /api/submissions/:id → Delete submission

Comments
POST /api/submissions/:id/comments → Add comment

GET /api/submissions/:id/comments → List comments

PATCH /api/comments/:id → Update comment

DELETE /api/comments/:id → Delete comment

Review Workflow
POST /api/submissions/:id/approve → Approve submission

POST /api/submissions/:id/request-changes → Request changes

GET /api/submissions/:id/reviews → View review history

Notifications
GET /api/users/:id/notifications → User activity feed

Analytics / Stats
GET /api/projects/:id/stats → Project-level stats

🔧 ##Testing
Use Postman to test API endpoints.
Base URL: http://localhost:5000

🎯 ##Author
Thabiso Magagula

