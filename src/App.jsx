import './App.css'
import { useState } from 'react'
function App() {
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [tasks, setTasks] = useState([]);
  const handleAddTask = () => {
    if (taskTitle === "") {
        alert("Task title cannot be empty");
        return;
    }
    if (taskDate === "") {
        alert("Please select a date");
        return;
    }

    const newTask = {
      id: Date.now(),
      title: taskTitle,
      date: taskDate,
      completed: false
    };
    
    setTasks([...tasks, newTask]);
    setTaskTitle("");
    setTaskDate("");
  }; 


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
            <input type="text" placeholder="What needs doing?" className="task-input" value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)} />
            <input type="date" className="date-input" value={taskDate}
            onChange={(e) => setTaskDate(e.target.value)}/>
            <button className="add-btn" onClick={handleAddTask}>Add Task</button>
        </div>
        <div className="task-sections">
          <h2>My Tasks</h2>
          {tasks.length === 0 ? (
            <p>No tasks yet...</p>
          ) :
          (
            <ul className='task-list'>
              {tasks.map((task)=>(
                <li key={task.id} className='task-item'>
                 
                    <span className="task-title">{task.title}</span>
                    <span className="task-date">{task.date}</span>
                  
                </li>
              ))}
            </ul>
          )}
        </div>

        </main>
        <footer className="app-footer">
          <p>© 2025 Done by Mostafa Elnory</p>
        </footer>
      </div>
  )
}

export default App
