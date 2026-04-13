import { useState } from 'react'
import axios from 'axios'

const API = 'http://localhost:5000'

const statusColor = {
  'todo': '#888',
  'in-progress': '#e6a817',
  'done': '#2e9e6b'
}

function TaskItem({ task, onDelete, onUpdate }) {
  const [status, setStatus] = useState(task.status)

  const handleStatus = async (e) => {
    const newStatus = e.target.value
    setStatus(newStatus)
    try {
      const res = await axios.put(API + '/tasks/' + task.id, {
        title: task.title,
        description: task.description,
        status: newStatus
      })
      onUpdate(res.data)
    } catch {
      alert('Could not update status')
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Delete this task?')) return
    try {
      await axios.delete(API + '/tasks/' + task.id)
      onDelete(task.id)
    } catch {
      alert('Could not delete task')
    }
  }

  return (
    <div className="task-item" style={{ borderLeft: '4px solid ' + statusColor[status] }}>
      <h3>{task.title}</h3>
      {task.description && <p>{task.description}</p>}
      <div className="task-actions">
        <select value={status} onChange={handleStatus}>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <button className="del-btn" onClick={handleDelete}>Delete</button>
      </div>
    </div>
  )
}

export default TaskItem