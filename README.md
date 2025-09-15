# 📝 DSA Problem Tracker

A simple **DSA Problem Tracker** to help you track, practice, and manage coding problems from platforms like **LeetCode**, **HackerRank**, etc.  
Built with **React** for the frontend and **Node.js + Express + MongoDB** for the backend. No authentication required — just CRUD functionality.

---

## 🚀 Features

- Add, update, and delete problems
- Track practice count and last practiced date
- Mark problems as completed or incomplete
- Automatically schedule next practice date (every 2 days)
- Filter problems: All, Due, Overdue, Completed
- Summary statistics for quick insights

---

## 🛠 Tech Stack

**Frontend:**

- React.js  
- Tailwind CSS  
- Vite (frontend bundler)  

**Backend:**

- Node.js + Express.js  
- MongoDB (via Mongoose)  
- dotenv for environment variables  

---

## 📁 Project Structure

### Backend

```
backend/
├─ server.js           # Entry point
├─ package.json
├─ .env                # MongoDB URI and PORT
├─ models/
│  └─ Problem.js       # Problem schema
├─ routes/
│  └─ problemRoutes.js # CRUD routes
└─ config/
   └─ conn.js          # MongoDB connection
```

### Frontend

```
frontend/
├─ src/
│  ├─ App.jsx
│  ├─ index.jsx
│  └─ components/
│     ├─ AddProblemForm.jsx
│     ├─ ProblemList.jsx
│     ├─ FilterTabs.jsx
│     └─ SummaryStats.jsx
├─ .env                # VITE_API_URL
└─ package.json
```

---

## ⚡ Installation

### 1️⃣ Backend

```bash
cd backend
npm install
```

Create `.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/dsa_tracker
```

Start server:

```bash
node server.js
```

✅ Should see:

```
🚀 Server running on port 5000
✅ MongoDB Connected
```

---

### 2️⃣ Frontend

```bash
cd frontend
npm install
```

Create `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start development server:

```bash
npm run dev
```

Open the app in your browser at the URL shown by Vite (usually `http://localhost:5173`).

---

## 🔧 Usage

1. Add a new problem by entering the **title** and **URL**.  
2. Track practice count and mark as **practiced**.  
3. Toggle **completed** status.  
4. Filter problems using **All, Due, Overdue, Completed** tabs.  
5. View **summary stats** at the bottom.

---

## 📦 API Endpoints

| Method | Endpoint             | Description                     |
|--------|--------------------|---------------------------------|
| GET    | `/api/problems`     | Fetch all problems             |
| POST   | `/api/problems`     | Add a new problem              |
| PUT    | `/api/problems/:id` | Update a problem               |
| DELETE | `/api/problems/:id` | Delete a problem               |

---

## 🔗 Notes

- No authentication required; data is public for local usage.  
- Next practice date is set **2 days after adding or practicing**.  
- For MongoDB Atlas, replace `MONGO_URI` in `.env` with your cluster connection string.  

---

## 📌 License

MIT License
