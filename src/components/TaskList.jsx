import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteTask,
  updateTask,
  toggleCompleted,
} from "../features/tasks/TaskSlice";
import { FaTrash, FaEdit } from "react-icons/fa";
import "../css/TaskList.css";

const TaskList = () => {
  const tasks = useSelector((state) => state.tasks.taskList);
  const dispatch = useDispatch();

  const [isOpen, setIsOpen] = useState(false);
  const [editValue, setEditValue] = useState("");
  const [editId, setEditId] = useState(null);

  const handleEditClick = (task) => {
    setEditId(task.id);
    setEditValue(task.taskName);
    setIsOpen(true);
  };

  const handleUpdate = () => {
    if (!editValue.trim()) return;

    dispatch(updateTask({ id: editId, taskName: editValue }));
    setIsOpen(false);
    setEditValue("");
    setEditId(null);
  };

  const formatDate = (date) =>
    new Date(date).toLocaleString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  return (
    <>
      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className="task-item">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => dispatch(toggleCompleted(task.id))}
              className="checkbox"
            />

            <div className="task-info">
              <span className={task.completed ? "task-text done" : "task-text"}>
                {task.taskName}
              </span>
              <small className="task-date">{formatDate(task.date)}</small>
            </div>

            <div className="actions">
              <button
                className="icon-btn edit"
                onClick={() => handleEditClick(task)}
              >
                <FaEdit />
              </button>

              <button
                className="icon-btn delete"
                onClick={() => dispatch(deleteTask(task.id))}
              >
                <FaTrash />
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Edit Modal */}
      {isOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Edit Task</h3>

            <input
              type="text"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              className="modal-input"
            />

            <div className="modal-actions">
              <button className="update-btn" onClick={handleUpdate}>
                Update
              </button>
              <button
                className="cancel-btn"
                onClick={() => setIsOpen(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TaskList;
