import { useState } from "react";
import { useTodoContext } from "../context/TodoContext";

const TodoHeader = () => {
  const [inputValue, setInputValue] = useState("");
  const { addTodo } = useTodoContext();

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && inputValue.trim() !== "") {
      addTodo(inputValue.trim());
      setInputValue("");
    }
  };

  return (
    <header className="w-full max-w-137.5">
      <h1 className="text-center mb-8 text-[#b83f45] text-7xl font-thin">
        todos
      </h1>

      <div className="bg-white shadow-[0_2px_4px_0_rgba(0,0,0,0.2),0_25px_50px_0_rgba(0,0,0,0.1)] relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 text-2xl rotate-90">
          ❯
        </span>

        <input
          type="text"
          placeholder="What needs to be done?"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full pl-16 pr-4 py-4 text-2xl border-none outline-none focus:ring-0 placeholder:text-gray-300 placeholder:italic"
        />
      </div>
    </header>
  );
};

export default TodoHeader;
