# 📝 TodoMVC Clone (React + Tailwind)

A TodoMVC-style application built using React, Tailwind CSS, Context API, and custom hooks, focusing on clean architecture, separation of concerns, and state-driven UI.

## 🚀 Live Features

* Add new todos
* Toggle todo completion
* Delete individual todos
* Filter todos (All / Active / Completed)
* Clear completed todos
* Live active item count
* Footer hidden when no todos
* Pixel-perfect TodoMVC UI
* Clean React architecture (logic separated from UI)

## 🧠 Tech Stack

* React (Functional Components)
* React Hooks (`useState`, custom hooks)
* Context API (global shared state)
* Tailwind CSS (styling)
* Vite (development & bundling)

## 📁 Project Structure
```
src/
 ├─ hooks/
 │   └─ useTodos.js          # All business logic
 ├─ context/
 │   └─ TodoContext.jsx      # Shared state provider
 ├─ components/
 │   ├─ TodoHeader.jsx       # Add todo input
 │   ├─ TodoList.jsx         # Todo list rendering
 │   └─ TodoFooter.jsx       # Filters, count, clear completed
 ├─ App.jsx                  # UI composition only (no logic)
 ├─ main.jsx                 # App bootstrap + Provider
 └─ index.css                # Tailwind base styles
```

## 🧩 Architecture Overview

### 🔹 Separation of Concerns

* UI components are kept simple and declarative
* Business logic lives in a custom hook (`useTodos`)
* Shared state is handled via Context (`TodoContext`)
* `App.jsx` remains logic-free, responsible only for layout

### 🔹 State Flow
```
TodoProvider
   ↓
useTodos (state + logic)
   ↓
Context
   ↓
Components consume via useTodoContext
```

This ensures:
* One source of truth
* No prop drilling
* Predictable updates
* Easy scalability

## 🧠 Key React Concepts Used

* Controlled components
* Custom hooks
* Context API
* One-way data flow
* Derived state (filtered todos, active count)
* Conditional rendering

## 🖌 Styling

* Tailwind CSS utility classes
* Pixel-perfect match with TodoMVC design
* No custom CSS required
* Responsive and clean UI

## 🛠 Installation & Setup
```bash
# clone the repo
git clone https://gitlab.com/armanfarooqui/todo-app-react.git
# install dependencies
npm install

# start development server
npm run dev
```

## 📌 Future Enhancements

* Edit todo on double-click
* Toggle all todos
* Persist todos using localStorage
* Keyboard navigation improvements
* Unit tests

## 🎯 Learning Outcome

This project demonstrates:
* How to scale a React app cleanly
* How to avoid logic-heavy components
* How to share state professionally
* How to think like a frontend engineer, not just write code

## 🙌 Acknowledgements

Inspired by the official 

## 📄 License

This project is open-source and free to use for learning purposes.

---

## 💡 What's Next?

If you want, I can help you with:
* ✍️ Edit functionality (double-click)
* 💾 localStorage persistence
* 🧪 Interview explanation (Q&A style)
* 🚀 Deploying the app