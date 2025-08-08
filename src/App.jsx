import { useState } from "react";
import TodoItem from "./components/TodoItem";
import "./App.css";

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    setTasks((prev) => {
      return [...prev, { id: Date.now(), text: input.trim() }];
    });
    setInput("");
  };

  function deleteTask(id) {
    setTasks((prev) => {
      const result = prev.filter((task) => task.id !== id);
      return result;
    });
  }

  function editTask(id, newText) {
     setTasks(prev =>
    prev.map(task =>
      task.id === id ? { ...task, text: newText.trim() } : task
    )
  );
  }
  return (
    <div className="todo-container">
      <h1 className="todo-heading">My Todo App</h1>
      <div className="input-group">
        <input
          className="input-task"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              addTask();
            }
          }}
          placeholder="Add a task..."
        />
        <button onClick={addTask} className="add-btn">
          Add
        </button>
      </div>
      <div className="task-list">
        {tasks.map((task) => (
          <TodoItem
            key={task.id}
            task={task}
            onDelete={deleteTask}
            onEdit={editTask}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
