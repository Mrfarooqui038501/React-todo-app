import { createContext, useContext } from "react";import useTodos from "../hooks/UseTodos";

const TodoContext = createContext(null);

export const TodoProvider = ({ children }) => {
  const todosData = useTodos();

  return (
    <TodoContext.Provider value={todosData}>
      {children}
    </TodoContext.Provider>
  );
};

export const useTodoContext = () => {
  const context = useContext(TodoContext);

  if (!context) {
    throw new Error("useTodoContext must be used inside TodoProvider");
  }

  return context;
};
