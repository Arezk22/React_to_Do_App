function ToDoList({ task, deleteTask, taskComplete }) {
  return (
    <li
      className={`list-group-item d-flex justify-content-between align-items-center ${task.completed ? "bg-light" : ""}`}
    >
      <div className="d-flex align-items-center">
        {}
        <input
          type="checkbox"
          className="form-check-input me-3"
          checked={task.completed}
          onChange={() => taskComplete(task.id)}
          style={{ cursor: "pointer" }}
        />

        {}
        <span
          style={{
            cursor: "pointer",
            textDecoration: task.completed ? "line-through" : "none",
            color: task.completed ? "gray" : "black",
          }}
          onClick={() => taskComplete(task.id)}
        >
          {task.text}
        </span>
      </div>

      <button
        className="btn btn-danger btn-sm"
        onClick={() => deleteTask(task.id)}
      >
        Delete
      </button>
    </li>
  );
}

export default ToDoList;
