Heartly 💗

Thoughtful words. Meaningful moments.

Heartly is an AI-powered web application designed to help people create personalized letters and plan meaningful experiences. By combining artificial intelligence with location-based recommendations, Heartly makes it easier to turn thoughtful ideas into memorable moments.

✨ Features

💌 AI Love Letter Generator

Generate personalized letters using AI.

Customize letters based on interests, personality, and relationship.

Choose different tones and occasions.

Include personal messages.

Copy generated letters easily.

📍 AI Date Planner

Generate personalized date plans.

Customize plans according to location, budget, interests, and occasion.

Receive nearby place recommendations.

Choose activity categories such as cafes.

Copy generated date plans.

👤 User Accounts

User registration and login.

Authentication using access tokens.

Personal account sessions.

Logout functionality.

📚 Personal History

Automatically save generated letters and date plans.

View previously generated content.

Copy saved content.

Delete individual saved records with confirmation.

Keep personal records associated with user accounts.

🛠️ Technologies Used

Component

Technology

Frontend

React

Frontend tooling

Vite

Styling

CSS

Backend

Python, FastAPI

AI Model

Ollama, Qwen 2.5

Database

SQLite

ORM

SQLAlchemy

Authentication

JWT

Location services

Nearby place recommendations

📁 Project Structure

Heartly/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── app/
│   │   ├── routers/
│   │   ├── models/
│   │   ├── services/
│   │   └── dependencies/
│   ├── main.py
│   └── requirements.txt
│
├── ml/
├── docs/
│   ├── project-overview.md
│   ├── requirements.md
│   └── system-architecture.md
│
├── README.md
└── .gitignore

⚙️ Installation and Setup

Prerequisites

Make sure you have installed:

Python

Node.js and npm

Git

Ollama

1. Clone the repository

git clone https://github.com/menna263/heartly.git
cd heartly

2. Set up the backend

cd backend

python -m venv .venv

.\.venv\Scripts\Activate.ps1

pip install -r requirements.txt

uvicorn main:app --reload

Backend runs at:

http://127.0.0.1:8000

API documentation:

http://127.0.0.1:8000/docs

3. Set up Ollama

Install Ollama and make sure the required Qwen 2.5 model is available locally.

4. Set up the frontend

Open a second terminal:

cd frontend

npm install

npm run dev

Frontend runs at the local URL displayed in your terminal, usually:

http://localhost:5173

🖥️ Application Screenshots

Screenshots of the application will be added here.

Suggested screenshots:

Homepage

Login and registration

Love Letter Generator

Date Planner

My History

🎯 Project Goal

The goal of Heartly is to demonstrate how artificial intelligence, web development, database management, and location-based services can work together to create a useful and personalized application.

🚀 Future Improvements

More personalized AI recommendations.

Additional date-planning categories.

Improved user experience and accessibility.

Further enhancements to recommendation functionality.

👩‍💻 Author

Developed as a software engineering portfolio project.

GitHub: menna263

Heartly — Thoughtful words. Meaningful moments. 💗
