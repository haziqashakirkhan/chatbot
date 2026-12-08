# NOVA — AI Chatbot

A lightweight AI chatbot built with Flask and Groq, featuring a responsive web interface, conversation context, and automated testing.

## Overview

NOVA is a web-based AI assistant that connects a Flask backend to Groq's language model API. Users can interact with the assistant through a browser-based chat interface.

The project is also a learning environment for backend development, software testing, and CI/CD practices.

## Tech Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| Flask | Web framework and API |
| Groq API | AI response generation |
| HTML, CSS, JavaScript | Frontend |
| python-dotenv | Environment configuration |
| Pytest | Automated testing |
| Git & GitHub | Version control |
| GitHub Actions | CI/CD automation |

## Features

- AI-powered conversations using Groq.
- Conversation context through message history.
- Responsive dark-themed interface.
- Backend request validation.
- Error handling for API failures.
- Automated backend tests with Pytest.

## Project Structure

```text
chatbot/
│
├── static/
│   ├── script.js
│   └── style.css
│
├── templates/
│   └── index.html
│
├── app.py
├── test_app.py
├── requirements.txt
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

Open [http://127.0.0.1:5000](http://127.0.0.1:5000) in your browser.

## Testing

The project uses Pytest for automated testing.

Run:

```bash
pytest -v
```

Tests help verify backend functionality, request validation, and error handling.

## CI/CD

GitHub Actions will be used to automate the testing workflow.

The planned pipeline:

1. Developer pushes code to GitHub.
2. GitHub Actions starts automatically.
3. Python dependencies are installed.
4. Pytest executes automated tests.
5. The workflow reports whether the changes pass or fail.

## Learning Objectives

This project is being used to practice:

- Flask backend development.
- REST API communication.
- Environment variable management.
- Automated testing with Pytest.
- Git and GitHub workflows.
- Continuous Integration and Continuous Deployment.

## Project Status

**In development.**

The application, backend integration, and initial testing setup are being developed. CI/CD automation is part of the ongoing learning process.

## Author

Haziqa Shakir Khan

[GitHub](https://github.com/haziqashakirkhan)
[insta](haziqa_khan.py)
