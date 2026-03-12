import React from "react";

function TaskItem({task,deleteTask,toggleTask}){

  return(
    <div style={{border:"1px solid gray",margin:"10px",padding:"10px"}}>

      <h3
        style={{
          textDecoration: task.completed ? "line-through" : "none"
        }}
      >
        {task.title}
      </h3>

      <p>Priority : {task.priority}</p>

      <button onClick={()=>toggleTask(task.id)}>
        {task.completed ? "Undo" : "Complete"}
      </button>

      <button onClick={()=>deleteTask(task.id)}>
        Delete
      </button>

    </div>
  )
}

export default TaskItem;