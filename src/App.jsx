import TodoHeader from "./components/TodoHeader";
import TodoList from "./components/TodoList";
import TodoFooter from "./components/TodoFooter";

function App() {
  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <main className="flex flex-col items-center pt-12 px-4">
        <TodoHeader />
        <TodoList />
        <TodoFooter />
      </main>
    </div>
  );
}

export default App;
