import { useState } from "react";
import '../todoitem.css'

function TodoItem({ task, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(task.text);

  function saveEdit() {
    onEdit(task.id, text);
    setIsEditing(false);
  }
  return (
    <div className="task-item">
      {isEditing ? (
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key == "Enter") {
              onEdit(task.id, text);
              setIsEditing(false);
            }
          }}
          className="edit-input"
        />
      ) : (
     <span className="task-text">
  {task.text.length > 30 ? task.text.slice(0, 30) + '...' : task.text}
</span>

      )}

      {isEditing ? (
        <button onClick={saveEdit} className="save-btn">
          Save
        </button>
      ) : (
        <button onClick={() => setIsEditing(true)} className="edit-btn">
          Edit
        </button>
      )}
      <button onClick={() => onDelete(task.id)} className="delete-btn">
        Delete
      </button>
    </div>
  );
}
export default TodoItem;
