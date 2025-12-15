import { useEffect, useState } from "react";
import "./index.css";
import confetti from "canvas-confetti";

import NotebookBackground from "./components/NotebookBackground.jsx";
import TodoInput from "./components/TodoInput.jsx";
import {
  fetchTasks,
  createTask,
  toggleTask as apiToggle,
  updateTask,
  deleteTask as apiDelete
} from "./services/taskService";

function playDoneSound() {
  const audio = new Audio("/done.mp3");
  audio.volume = 0.6;
  audio.play();
}

function playDeleteSound() {
  const audio = new Audio("/delete.mp3");
  audio.volume=0.6;
  audio.play();
}

function fireConfetti() {
  confetti({
    particleCount: 80,
    spread: 70,
    origin: { y: 0.6 },
    colors: ["#FF69B4", "#FFB6C1", "#FFC0CB"]
  });
}


export default function TodoApp() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTasks().then(setTasks);
  }, []);

async function addTask(title) {
  const task = await createTask(title);
  setTasks(prev => [...prev, task]);
}

async function toggleTask(id) {
  const currentTask = tasks.find(t => t.id === id);
  if (currentTask && !currentTask.completed) {
    fireConfetti();
    playDoneSound();
  }
  const updated = await apiToggle(id);

  setTasks(prev =>
    prev.map(t => (t.id === id ? updated : t))
  );
}


async function deleteTask(id) {
  await apiDelete(id);
  setTasks(prev => prev.filter(t => t.id !== id));
  playDeleteSound();
}

async function editTask(id, title) {
  const updated = await updateTask(id, title);
  setTasks(prev =>
    prev.map(t => (t.id === id ? updated : t))
  );
}
const completedCount = tasks.filter(task => task.completed).length;
const uncompletedCount = tasks.filter(task => !task.completed).length;

  return (
    <div className="container">
      <h1>My To Do's</h1>
      <h2 className="subtitle">✨ Stay organized and productive!</h2>

      <TodoInput AddTask={addTask} />

      <NotebookBackground
        tasks={tasks}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
        editTask={editTask}
      />
    </div>
  );
}
