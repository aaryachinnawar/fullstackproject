import axios from 'axios'
import './App.css'
import { useEffect, useState } from 'react'

const API='http://localhost:8080/api/tasks';

export default function App() {
  const[tasks, setTasks]=useState([]);
  const[title, setTitle]=useState('');


  const load = async() => {
    const res=await axios.get(API);
    setTasks(res.data);
  };

  const add = async() => {
    await axios.post(API, {title, completed: false});
    setTitle('');
    load();
  };

  const remove = async(id) => {
    await axios.delete(`${API}/${id}`);
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return(
    <>
      <h1>Task Manager</h1>
      <input 
        type="text" 
        value={title} 
        onChange={e => setTitle(e.target.value)} 
        placeholder="New Task Title"
      />
      <button onClick={add}>Add Task</button>
      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            {task.title} 
            <button onClick={() => remove(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  )
  }



