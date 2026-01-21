import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../features/tasks/TaskSlice";
import "../css/TaskForm.css";

function TaskForm() {
  const [taskName, setTask] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const dispatch = useDispatch();

  function handleAddTask() {
    if (taskName.trim() === "") {
      setErrorMsg("Please enter a task");
      return;
    }

    dispatch(
      addTask({
        id: crypto.randomUUID(),
        date: Date.now(),
        taskName,
        completed: false,
      }),
    );

    setTask("");
    setErrorMsg("");
  }

  return (
    <div className="task-form-wrapper">
      <h1 className="app-title">Task Manager App</h1>

      <div className="task-form">
        <input
          type="text"
          placeholder="Enter a task"
          value={taskName}
          onChange={(e) => setTask(e.target.value)}
          className={errorMsg ? "input error" : "input"}
        />

        <button onClick={handleAddTask} className="add-btn">
          Add Task
        </button>
      </div>

      {errorMsg && <p className="error-text">{errorMsg}</p>}
    </div>
  );
}

export default TaskForm;
