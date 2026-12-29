# HireMind AI 🚀
### AI-Powered Resume Intelligence & Recruitment Platform

HireMind AI is a full-stack recruitment platform designed to simplify the hiring process through intelligent resume management, candidate evaluation, and AI-powered recruitment automation.

The platform aims to connect job seekers and recruiters through an intelligent system that improves resume analysis, candidate matching, and recruitment efficiency.

## ✨ Key Features

### 👤 User Management
- User registration and login.
- Secure JWT-based authentication.
- Role-based access for candidates and recruiters.
- User profile management.

### 📄 Resume Intelligence
- Resume uploading and management.
- Automated resume parsing.
- Candidate information extraction.
- AI-powered resume analysis.

### 🤖 AI-Powered Recruitment
- Intelligent candidate screening.
- Resume and job description matching.
- Candidate ranking and evaluation.
- Recruitment insights.

### 🏢 Recruiter Management
- Job posting management.
- Candidate management.
- Resume shortlisting.
- Recruitment dashboard.

## 🛠️ Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React.js, Vite |
| UI | CSS, Lucide React |
| Backend | Python, Django |
| API | Django REST Framework |
| Authentication | JWT |
| Database | PostgreSQL (production target) |
| API Testing | Postman |
| Deployment | Vercel, Render |

## 📂 Project Structure

```text
HireMind-AI/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── assets/
│       ├── App.jsx
│       └── main.jsx
│
├── backend/
│   ├── manage.py
│   ├── config/
│   ├── accounts/
│   └── requirements.txt
│
├── .gitignore
└── README.md
```

*The structure above is a suggested layout; adjust it to match your actual repository.*

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd HireMind-AI
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend development server:

```text
http://localhost:5173
```

### 3. Backend Setup

Create a virtual environment:

```bash
cd backend

python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Apply migrations:

```bash
python manage.py migrate
```

Start Django development server:

```bash
python manage.py runserver
```

Backend development server:

```text
http://127.0.0.1:8000/
```

## 🔐 Security

Security is an important part of HireMind AI.

Planned production security practices include:

- JWT access and refresh token authentication.
- HTTP-only cookies for secure token storage.
- CSRF protection.
- CORS configuration.
- Environment-based secret management.
- Role-based authorization.
- HTTPS in production.

## 🧪 API Testing

Backend REST APIs are tested using Postman.

Testing includes:
- User registration.
- User login.
- Authentication validation.
- Protected API endpoints.
- User profile retrieval.
- Invalid token handling.

## 🌐 Deployment

Planned production deployment:

| Application | Platform |
|---|---|
| React Frontend | Vercel |
| Django Backend | Render |
| Database | PostgreSQL |

Production deployment will include environment configuration, secure cookie settings, HTTPS, CORS, and CSRF configuration.

## 🚧 Development Roadmap

- [x] React frontend initialization.
- [x] Registration page development.
- [x] Login page development.
- [x] Django backend initialization.
- [x] User registration API.
- [ ] Production-grade JWT cookie authentication.
- [ ] Candidate and recruiter role management.
- [ ] Resume upload and parsing.
- [ ] AI-powered resume analysis.
- [ ] Job description matching.
- [ ] Candidate ranking and shortlisting.
- [ ] Recruiter dashboard.
- [ ] Production deployment.

## 🎯 Project Objective

The primary objective of HireMind AI is to develop a production-oriented AI recruitment ecosystem that combines full-stack software engineering, secure authentication, REST API development, and artificial intelligence.

## 👩‍💻 Developer

**Jiji Gomez**

AI Engineer | Data Scientist | Python Developer

- GitHub: [github.com/jijigomez](https://github.com/jijigomez)
- LinkedIn: [Jiji Gomez](https://www.linkedin.com/in/jiji-gomez-640b2a24b/)

---

*HireMind AI — Making recruitment smarter through artificial intelligence.*
