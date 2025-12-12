import './App.css'
import { useState } from 'react'
function App() {
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [tasks, setTasks] = useState([]);
  

  return (
      <div className='app-container'>
        <header className='hero-section'>
          <div className='hero-message'>
            <h1>Task Flow</h1>
            <p>Stay organized, one task at a time.</p>
          </div>
          
        </header>
        <main className='main-content'>
          <div className="input-group">
            <input type="text" placeholder="What needs doing?" className="task-input" />
            <input type="date" className="date-input" />
            <button className="add-btn">Add Task</button>
        </div>
        <div className="task-sections">
          <h2>My Tasks</h2>
          <p>No tasks yet...</p>
        </div>

        </main>
        <footer className="app-footer">
          <p>© 2025 Done by Mostafa Elnory</p>
        </footer>
      </div>
  )
}

export default App
