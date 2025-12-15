```md
# 📝 Notebook To-Do List App

A clean, aesthetic, full-stack **To-Do List application** inspired by a notebook UI.  
Built to understand real-world **frontend–backend flow**, state management, database integration, and deployment-ready project structure.

---

## ✨ Features

- 📒 Notebook-style UI with ruled paper effect  
- ➕ Add new tasks  
- ✏️ Edit existing tasks inline  
- 🗑️ Delete tasks  
- ✅ Mark tasks as completed / uncompleted  
- 🎉 Confetti + 🔊 sound on task completion  
- 📊 Live task statistics:
  - Completed count
  - Pending count
- 📌 Fixed stats bar at the bottom of the notebook  
- 💾 Persistent storage using PostgreSQL  
---
## 🛠️ Tech Stack

### Frontend
- React (Vite)
- CSS (custom notebook UI)
- Fetch API

### Backend
- Node.js
- Express.js
- PostgreSQL
- pg (node-postgres)
- dotenv
---

## 📂 Project Structure
```
todo-notebook-app/
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ ├── services/
│ │ ├── TodoApp.jsx
│ │ └── index.css
│ └── package.json
├── backend/
│ ├── routes/
│ ├── db.js
│ ├── server.js
│ ├── .env.example
│ └── package.json
└── README.md
````
---

## ⚙️ Local Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/yourusername/todo-notebook-app.git
cd todo-notebook-app
````
---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file (do NOT commit this):

```env
DATABASE_URL=postgresql://username:password@localhost:5432/todo_app
```
Start the backend:

```bash
node server.js
```
### 3️⃣ Database Setup (PostgreSQL)

```sql
CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  completed BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```
---

### 4️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```
---
## 👩‍💻 Author
Built by **Tanvi**
---

⭐ If you found this project helpful or inspiring, feel free to star the repository!

```
```
