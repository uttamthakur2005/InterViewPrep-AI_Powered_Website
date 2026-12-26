# InterviewPrep

**Prepare for interviews with a report tailored to your resume, background, and target role.**

InterviewPrep is a full-stack web application that uses Google Gemini to turn a PDF resume, a self-description, and a job description into a structured interview preparation report.

## Features

- **Explore before signing in:** Public landing page explains the workflow and report contents.
- **Personalized report generation:** Upload a PDF resume (up to 3 MB), describe your background, and paste the full job description.
- **Structured AI report:**
  - Role match score from 0 to 100
  - Technical and behavioral interview questions, with intent and answer guidance
  - Evidence-based skill gaps with severity
  - An actionable preparation plan
- **Saved report history:** Each generated report is associated with the signed-in user and saved in MongoDB. Users can generate multiple reports.
- **My Account:** View profile details and browse paginated report history.
- **Reopen and print reports:** Open a saved report anytime. The PDF action opens the browser print dialog; choose **Save as PDF**.
- **Authentication:** Register and log in using JWT-based cookie authentication.
- **Responsive UI:** Landing, workspace, account, and report pages adapt to smaller screens. Animations respect reduced-motion preferences.
- **Confirm dialogs:** Confirm or cancel actions such as finishing a report or logging out.

## Application Flow

1. Visit `/` to explore the public landing page.
2. Register or log in.
3. Use `/app` to upload your resume and enter the other details.
4. Review the generated report, download/print it as PDF, or select **Done** to start another report.
5. Visit `/account` to view saved reports and reopen one.

## Tech Stack

**Frontend:** React, Vite, React Router, Axios, Sass, Oxlint  
**Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs, Multer, pdf-parse, Zod, Google GenAI SDK

## Getting Started

### Requirements

- Node.js 20.19+ (or 22.12+) and npm
- MongoDB local instance or MongoDB Atlas
- Google Gemini API key

### Install Dependencies

In separate terminals:

```bash
cd backend
npm install
```

```bash
cd frontend
npm install
```

### Configure Environment

Create `backend/.env`:

```env
GOOGLE_GEMINI_GENAI_API_KEY=your_gemini_api_key
MONGO_URI=mongodb://127.0.0.1:27017/interviewprep
JWT_SECRET=replace_with_a_long_random_secret
FRONTEND_URL=http://localhost:5173
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:8000
```

Use your own MongoDB connection string if using Atlas. Keep real `.env` files and credentials out of Git; do not commit API keys.

### Run Locally

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend in another terminal:

```bash
cd frontend
npm run dev
```

Open the Vite URL shown in the terminal, usually `http://localhost:5173`.

### Checks

```bash
cd frontend
npm run lint
npm run build
```

## API Overview

All routes are served by the backend, normally at `http://localhost:8000`.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/users/register` | Register with `username`, `email`, and `password` |
| `POST` | `/users/login` | Log in with `email` and `password` |
| `GET` | `/users/get-me` | Get the current signed-in user |
| `GET` | `/users/logout` | Log out |
| `POST` | `/interview/generate` | Generate and save an interview report |
| `GET` | `/interview/reports?page=1&limit=10` | List the signed-in user's reports |
| `GET` | `/interview/reports/:reportId` | Open one of the signed-in user's reports |

Interview endpoints require authentication. The generate endpoint accepts `multipart/form-data` with:

- `resume` — PDF file, maximum 3 MB
- `selfDescription` — candidate background and goals
- `jobDescription` — target role description

The report history endpoint defaults to 10 reports per page and supports a maximum page size of 50. Report access is scoped to the signed-in user.

## Report Generation Notes

The backend requests JSON output from Gemini and validates it against the report schema before saving. Temporary Gemini service errors may be retried; provider availability is not guaranteed. A valid API key, MongoDB connection, and signed-in user are required for report generation.
