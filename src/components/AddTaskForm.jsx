import React,{useState} from "react";

function AddTaskForm({addTask}){

  const [title,setTitle] = useState("");
  const [priority,setPriority] = useState("Low");
  const [error,setError] = useState("");

  const handleSubmit = (e)=>{
    e.preventDefault();

    if(title.trim().length < 3){
      setError("Title must be at least 3 characters");
      return;
    }

    const newTask={
      id:Date.now(),
      title,
      priority,
      completed:false
    }

    addTask(newTask);

    setTitle("");
    setPriority("Low");
    setError("");
  }

  return(
    <form onSubmit={handleSubmit}>

      <input
      className="border-2 p-1.75 m-2"
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
      />

      {error && <p style={{color:"red"}}>{error}</p>}

      <select
      className="border-2 p-1.75 m-2"
        value={priority}
        onChange={(e)=>setPriority(e.target.value)}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <button className="bg-blue-800 text-white p-2" type="submit">Add Task</button>

    </form>
  )
}

export default AddTaskForm;