# PDF Rule Checker -- Full-Stack Assignment Project

This project is built as a submission for the **NIYAMR AI 48-Hour
Full-Stack Developer Assignment**.\
The goal is to develop a simple PDF evaluation tool that uses an **LLM
model** to check whether a PDF document satisfies a set of rules entered
by the user.

## 🚀 Features

### 🖼 Frontend

-   Upload PDF (2--10 pages recommended)
-   Enter **3 custom rules**
-   Click **Check Document**
-   View results in a responsive table:
    -   **Rule**
    -   **PASS / FAIL**
    -   **Evidence**
    -   **Reasoning**
    -   **Confidence Score (0--100)**

### 🧠 Backend

-   Extracts text from PDF using `pdf-parse`
-   Sends text + rules to an LLM (Groq model)
-   LLM returns structured results in strict JSON
-   Safe JSON parsing prevents model errors
-   CORS enabled

## 🛠️ Tech Stack

### Frontend

-   HTML\
-   CSS\
-   JavaScript

### Backend

-   Node.js\
-   Express\
-   Multer\
-   pdf-parse\
-   Groq API (`llama-3.1-8b-instant`)\
-   dotenv\
-   CORS

## 📂 Project Structure

    pdf-rule-checker/
    │
    ├── backend/
    │   ├── server.js
    │   ├── pdfParser.js
    │   ├── package.json
    │   ├── .env
    │   └── (node_modules/)
    │
    └── frontend/
        ├── index.html
        ├── script.js
        └── style.css

## 📌 Setup Instructions

### 1️⃣ Clone the Repository

    git clone https://github.com/your-username/pdf-rule-checker.git
    cd pdf-rule-checker

### 2️⃣ Backend Setup

    cd backend
    npm install

Create `.env` file:

    GROQ_API_KEY=your_groq_api_key_here

Run backend:

    node server.js

### 3️⃣ Frontend Setup

Simply open:

    frontend/index.html

## ▶️ How to Use

1.  Upload any PDF file\
2.  Enter 3 rules (example below)
3.  Press **Check Document**
4.  View the results table

Example rules: - Document must contain a purpose section\
- Document must mention at least one date\
- Document must define at least one term

## 📸 Sample Output

    {
      "rule": "Document must contain a purpose section",
      "status": "pass",
      "evidence": "The document states the purpose on page 1...",
      "reasoning": "The PDF clearly defines a purpose section",
      "confidence": 92
    }

## 🙌 Author

**Deepak Rajput**\
Full-Stack Developer\
Assignment Submission for NIYAMR AI
