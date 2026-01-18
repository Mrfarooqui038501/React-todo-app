import { useTodoContext } from "../context/TodoContext";

const TodoFooter = () => {
  const {
    activeCount,
    filter,
    setFilter,
    clearCompleted,
    hasTodos,
  } = useTodoContext();

  if (!hasTodos) return null;

  return (
    <>
      <div className="w-full max-w-137.5 bg-white shadow-[0_2px_4px_0_rgba(0,0,0,0.2),0_25px_50px_0_rgba(0,0,0,0.1)]">
        <div className="flex items-center justify-between px-4 py-3 text-sm text-gray-400 border-t border-gray-200">
          <p>{activeCount} items left</p>

          <div className="flex gap-2">
            {["all", "active", "completed"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-2 py-1 border rounded ${
                  filter === f
                    ? "border-red-200"
                    : "border-transparent hover:border-gray-300"
                }`}
              >
                {f[0].toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          <button
            onClick={clearCompleted}
            className="px-2 py-1 hover:underline"
          >
            Clear completed
          </button>
        </div>
      </div>

      <footer className="w-full max-w-137.5 mt-16 mb-8 text-center text-gray-400 text-xs space-y-1">
        <p>Double-click to edit a todo</p>
        <p>
          Created by{" "}
          <a href="http://todomvc.com" className="hover:underline">
            the TodoMVC Team
          </a>
        </p>
        <p>
          Part of{" "}
          <a href="http://todomvc.com" className="hover:underline">
            TodoMVC
          </a>
        </p>
      </footer>
    </>
  );
};

export default TodoFooter;
