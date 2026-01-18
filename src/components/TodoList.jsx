import { useState } from "react";
import { useTodoContext } from "../context/TodoContext";

const TodoList = () => {
  const { todos, toggleTodo, deleteTodo, editTodo } = useTodoContext();
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const startEditing = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = (id) => {
    if (editText.trim() !== "") {
      editTodo(id, editText.trim());
    }
    setEditingId(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  return (
    <section className="w-full max-w-137.5 bg-white shadow-[0_2px_4px_0_rgba(0,0,0,0.2),0_25px_50px_0_rgba(0,0,0,0.1)] mt-px">
      <ul className="m-0 p-0 list-none">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex items-center gap-4 px-4 py-3 border-b border-gray-200 text-lg"
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
              className="w-5 h-5 accent-green-500 cursor-pointer"
            />

            {/* EDIT MODE */}
            {editingId === todo.id ? (
              <input
                type="text"
                value={editText}
                autoFocus
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") saveEdit(todo.id);
                  if (e.key === "Escape") cancelEdit();
                }}
                onBlur={() => saveEdit(todo.id)}
                className="flex-1 px-2 py-1 text-lg border border-gray-300 outline-none focus:ring-0"
              />
            ) : (
              <span
                onDoubleClick={() => startEditing(todo)}
                className={`flex-1 cursor-pointer ${
                  todo.completed
                    ? "line-through text-gray-400"
                    : "text-gray-700"
                }`}
              >
                {todo.text}
              </span>
            )}

            <button
              onClick={() => deleteTodo(todo.id)}
              className="text-gray-400 hover:text-red-500 text-xl font-bold"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default TodoList;
