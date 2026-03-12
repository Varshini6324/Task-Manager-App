import React, {useState} from "react";
import AddTaskForm from "./AddTaskForm";
import TaskList from "./TaskList";

function TaskManager(){

  const [tasks,setTasks] = useState([]);

  const addTask = (task)=>{
    setTasks([...tasks,task]);
  }

  const deleteTask = (id)=>{
    setTasks(tasks.filter(task=>task.id!==id));
  }

  const toggleTask = (id)=>{
    setTasks(
      tasks.map(task =>
        task.id===id ? {...task, completed:!task.completed} : task
      )
    )
  }

  const completedCount = tasks.filter(task=>task.completed).length;

  return(
    <div>

      <p>Total Tasks : {tasks.length}</p>
      <p>Completed : {completedCount}</p>

      <AddTaskForm addTask={addTask}/>

      <TaskList
        tasks={tasks}
        deleteTask={deleteTask}
        toggleTask={toggleTask}
      />

    </div>
  )
}

export default TaskManager;