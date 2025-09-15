import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { supabase } from './supabase-client'
import './App.css'

function App() {
  const [newTask,setNewTask]  = useState({title: "", description: ""})
  const [tasks,setTask] = useState([])
  const [loading,setLoading] = useState(false)

  // create a new task in supabase

  const handleSubmit = async (e) => {
    e.preventDefault();

    const {error} = await supabase.from("tasks").insert(newTask).single();

    if (error) {
      console.log("Error creating task:", error);
    }

    setNewTask({title: "", description: ""}); 
    fetchTasks();
  }


  // fetch tasks from supabase

  const fetchTasks = async () => {{
    const {data,error} = await supabase.from("tasks").select("*");

    if (error)  {
      console.log("error in fetching tasks:",error)
    }
    else{
      setTask(data)
    }

    setNewTask({title: "", description: ""});
  }
}

// delete a task from supabase

const handleDelete = async (id) => {
  const {error} = await supabase.from("tasks").delete().eq("id",id);

  if (error) {
    console.log("Error deleting task:", error);
  }

  fetchTasks();
}

// const handleToggle = () => {

//   if(!loading){
//     setLoading(true);
//   }
//   else{
//     setLoading(false);
//   }
//   console.log(loading);
// }


  useEffect(()=>{
    fetchTasks();
    },[])




  return (
    <>
      <div className="min-h-screen bg-slate-800 text-white flex flex-col items-center p-6">
  {/* Header */}
  <h1 className="text-3xl font-bold mb-6 font-mono text-gray-300">TASK MANAGER</h1>

  {/* New Task Form */}
  <div className="newtask w-full max-w-md bg-slate-700 p-6 rounded-2xl shadow-lg">
    <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
      <input
        className="p-2 rounded-lg focus:outline-1 focus:outline-green-500 text-white"
        type="text"
        onChange={(e) => setNewTask((prev) => ({...prev, title: e.target.value}))}
        placeholder="Enter task title"
        value={newTask.title}
      />
      <textarea
        className="p-2 rounded-lg text-white focus:outline-1 focus:outline-green-500"
        rows="4"
        onChange={(e) => setNewTask((prev) => ({...prev, description: e.target.value}))}
        placeholder="Enter task description"
        value={newTask.description}
      />
      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 p-2 rounded-lg font-semibold"
      >
        Add Task
      </button>
    </form>
  </div>

  {/* Task List */}
  <div className="tasklist w-full max-w-md mt-6 space-y-4">
    {/* Example Task Item */}
    {tasks.map((task) => (
          <div
            key={task.id}
            className="task bg-slate-700 p-4 rounded-2xl shadow-lg flex justify-between items-center"
          >
            <div>
              <h2 className="text-xl font-semibold">{task.title}</h2>
              <p className="text-sm text-slate-300">{task.description}</p>
            </div>
            <button onClick={()=> handleDelete(task.id)} className="bg-red-500 hover:bg-red-600 p-2 rounded-lg font-semibold">
              Delete
            </button>
          </div>
        ))}
    {/* More tasks can be added here */}
    <div className="d flex justify-center items-center">
    {/* <button onClick={handleToggle} className='text-center p-2 bg-green-400 text-white font-bold rounded-xl mt-4 flex' >Reload</button> */}
    </div>
    </div>
  </div>
    </>
  )
}

export default App
