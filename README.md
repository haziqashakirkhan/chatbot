# NOVA — AI Chatbot

A lightweight AI chatbot built with Flask and Groq, featuring a responsive web interface, conversation context, automated testing, and Docker containerization.

## Overview

NOVA is a web-based AI assistant that connects a Flask backend to Groq's language model API. Users can interact with the assistant through a browser-based chat interface.

The project is also a learning environment for backend development, testing, Docker, and CI/CD practices.

## Tech Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| Flask | Web framework and API |
| Groq API | AI response generation |
| HTML, CSS, JavaScript | Frontend |
| python-dotenv | Environment configuration |
| Pytest | Automated testing |
| Docker | Application containerization |
| Git & GitHub | Version control |
| GitHub Actions | CI/CD automation |

## Features

- AI-powered conversations using Groq.
- Conversation context through message history.
- Responsive dark-themed interface.
- Backend request validation.
- Error handling for API failures.
- Automated backend tests with Pytest.
- Docker-based application packaging.

## Project Structure

```text
chatbot/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── static/
│   ├── script.js
│   └── style.css
│
├── templates/
│   └── index.html
│
├── tests/
│   └── test_app.py
│
├── app.py
├── requirements.txt
├── Dockerfile
├── .dockerignore
├── .gitignore
├── .env.example
└── README.md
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

Activate it on Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

### 3. Install dependencies

```bash
python -m pip install -r requirements.txt
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=your_supported_model_id
```

Never commit your actual `.env` file or API credentials.

### 5. Run the application

```bash
python app.py
```

Open http://127.0.0.1:5000 in your browser.

## Testing

The project uses Pytest for automated testing.

Run:

```bash
pytest -v
```

Tests help verify backend functionality, request validation, and error handling.

## Docker

Build the Docker image:

```bash
docker build -t nova-chatbot .
```

Run the container:

```bash
docker run -d \
  -p 5000:5000 \
  --env-file .env \
  --name nova \
  nova-chatbot
```

Open http://localhost:5000.

## CI/CD

The project is being developed with a GitHub Actions CI/CD workflow.

The intended pipeline is:

1. Developer pushes code to GitHub.
2. GitHub Actions starts automatically.
3. Python dependencies are installed.
4. Pytest executes automated tests.
5. The workflow reports whether the changes pass or fail.

Future improvements include automated Docker image builds and deployment.

## Learning Objectives

This project is being used to practice:

- Flask backend development.
- REST API communication.
- Environment variable management.
- Automated testing with Pytest.
- Docker images and containers.
- Git and GitHub workflows.
- Continuous Integration and Continuous Deployment.

## Project Status

**In development.**

The application, backend integration, and initial testing setup are being developed. CI/CD automation is part of the ongoing learning process.

## Author

Haziqa Shakir Khan

[GitHub](https://github.com/haziqashakirkhan)
