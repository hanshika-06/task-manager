import { useState, useEffect } from 'react'
import axios from 'axios'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import './App.css'

const API = 'http://localhost:5000'

function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    axios.get(API + '/tasks')
      .then((res) => setTasks(res.data))
      .catch(() => setError('Cannot connect to backend. Is it running?'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="app">
      <h1>Task Manager</h1>
      <div className="summary">
        <span>{tasks.filter(t => t.status === 'todo').length} todo</span>
        <span style={{ color: '#e6a817' }}>
          {tasks.filter(t => t.status === 'in-progress').length} in progress
        </span>
        <span style={{ color: '#2e9e6b' }}>
          {tasks.filter(t => t.status === 'done').length} done
        </span>
      </div>
      <TaskForm onTaskAdded={(t) => setTasks([t, ...tasks])} />
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {!loading && !error && (
        <TaskList
          tasks={tasks}
          onDelete={(id) => setTasks(tasks.filter(t => t.id !== id))}
          onUpdate={(updated) => setTasks(tasks.map(t => t.id === updated.id ? updated : t))}
        />
      )}
    </div>
  )
}

export default App