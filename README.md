# 🚀 Transaction Management System

A full-stack transaction management system.  
Users can **add new transactions** (which are uploaded to the backend server) and **view all transactions** on the frontend.  
Built with **React (Vite + TailwindCSS)** for the frontend and **FastAPI** for the backend.

---

## 📋 Prerequisites

Before running the project, ensure you have the following installed:

- **Node.js** : v22.18.0 (includes npm)  
- **Python** : 3.11 (includes pip)  

---

## ⚙️ Installation & Running

1. Clone the repository:
   ```bash
   git clone https://github.com/darkodj97/transaction-management-system.git
   cd transaction-management-system
   ```

### 🔹 Backend (FastAPI)

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Setup virtual environment:
   ```bash
   python3.11 -m venv .venv    # Linux/Mac
   python -m venv .venv        # Windows

   source .venv/bin/activate   # Linux/Mac
   .venv\Scripts\activate      # Windows
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Run the backend server:
   ```bash
   fastapi dev main.py
   ```

5. Access the backend:
   - API: `http://127.0.0.1:8000`  
   - Interactive docs: `http://127.0.0.1:8000/docs`

---

### 🔹 Frontend (React + Vite + Tailwind)

1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the dev server:
   ```bash
   npm run dev
   ```

4. Access the frontend:
   - App: `http://localhost:5173` (or whichever port Vite chooses)

---

## 🔧 Configuration

No additional configuration is required for this project.  

---

## 🛠️ Tech Stack

- **React** 19.1.1  
- **Vite** 7.1.3  
- **TailwindCSS** 4.1.12  
- **Python** 3.11
- **FastAPI** 0.116.1  

---

## 📖 API Documentation

### 📄 Get All Transactions
**GET** `/transactions`

**Response** (example):
```json
[
  {
    "date": "2025-08-28",
    "account_number": "1234-5678-1119",
    "account_holder_name": "John Doe",
    "amount": 250.75,
    "status": "Settled"
  },
  {
    "date": "2025-08-29",
    "account_number": "9876-5432-1111",
    "account_holder_name": "Jane Smith",
    "amount": 99.99,
    "status": "Pending"
  }
]
```

---

### ➕ Create Transaction
**POST** `/transactions`

**Request Body**
```json
{
  "date": "2025-08-29",
  "account_number": "5558-8811-1231",
  "account_holder_name": "Alice Johnson",
  "amount": 120.50,
  "status": "Pending"
}
```

**Response**
```json
{
  "date": "2025-08-29",
  "account_number": "5558-8811-1231",
  "account_holder_name": "Alice Johnson",
  "amount": 120.50,
  "status": "Pending"
}
```

---

## 🧪 Manual Testing

1. Start the backend server:
   ```bash
   cd backend
   fastapi dev main.py
   ```
   - Backend runs at: `http://127.0.0.1:8000`
   - Transactions endpoint (JSON): `http://127.0.0.1:8000/transactions`

2. Start the frontend server:
   ```bash
   cd frontend
   npm run dev
   ```
   - Open the app at: `http://localhost:5173`

3. Perform manual checks:
   - Add a new transaction from the frontend form  
   - Verify the new transaction appears in the frontend list  
   - Confirm the same transaction is present in the JSON at `http://127.0.0.1:8000/transactions`  

