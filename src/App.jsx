import React from "react";
import TaskManager from "./components/TaskManager";

function App(){
  return(
    <div>
      <h1 className="text-2xl m-2 text-blue-700">Task Manager App</h1>
      <TaskManager/>
    </div>
  )
}

export default App;