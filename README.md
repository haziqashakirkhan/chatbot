# NOVA — AI Chatbot

A web-based AI chatbot powered by **Python, Flask, and the Groq API**. NOVA provides conversational AI through a simple web interface.

## Features

- AI-powered conversations using Groq.
- Flask backend with a `/chat` API endpoint.
- Responsive frontend built with HTML, CSS, and JavaScript.
- Environment-based API key configuration.
- Input validation and error handling.
- Automated backend tests using Pytest.

## Tech Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| Flask | Web framework and API |
| Groq API | AI response generation |
| HTML | Frontend structure |
| CSS | Frontend styling |
| JavaScript | Chat interactions |
| python-dotenv | Environment variables |
| Pytest | Automated testing |
| Git & GitHub | Version control |
| Vercel | Deployment |

## Project Structure

```text
chatbot/
│
├── app.py
├── requirements.txt
├── test_app.py
├── .gitignore
├── .env.example
│
├── templates/
│   └── index.html
│
└── static/
    ├── style.css
    └── script.js
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/haziqashakirkhan/chatbot.git
cd chatbot
```

### 2. Create a virtual environment

```bash
python -m venv .venv
```

Activate it on Windows:

```bash
# Git Bash
source .venv/Scripts/activate

# PowerShell
.venv\Scripts\Activate.ps1
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=your_supported_groq_model
```

Get an API key from [Groq Console](https://console.groq.com/).

**Security:** Never upload your `.env` file or expose your API key publicly.

### 5. Run the application

```bash
python app.py
```

Open:

```text
http://127.0.0.1:5000
```

## Testing

Run automated tests using Pytest:

```bash
pytest -v
```

Tests help verify backend functionality and catch errors during development.

## Deployment — Vercel

NOVA can be deployed on Vercel without Docker.

1. Import the GitHub repository into Vercel.
2. Configure the project with the appropriate Python runtime.
3. Add the following environment variables in **Settings → Environment Variables**:

```text
GROQ_API_KEY
GROQ_MODEL
```

4. Enable the variables for the Production environment.
5. Redeploy the application after changing environment variables.

## Environment Variables

| Variable | Description |
|---|---|
| `GROQ_API_KEY` | Secret API key for Groq |
| `GROQ_MODEL` | Groq model identifier |

## Learning Goals

This project is also a practical learning exercise in:

- Python backend development
- REST API development
- Third-party API integration
- Environment variable management
- Backend testing with Pytest
- Git and GitHub workflows
- Application deployment with Vercel

## Author

**Haziqa Shakir Khan**

- GitHub: [@haziqashakirkhan](https://github.com/haziqashakirkhan)

---

*Built as a hands-on project to learn backend development, API integration, testing, and deployment.*
