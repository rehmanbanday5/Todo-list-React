import { useState } from "react";
import "./App.css";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  // Add todo
  function addTodo() {
    if (todo === "") return;

    setTodos([...todos, todo]);
    setTodo("");
  }

  // Delete todo
  function deleteTodo(index) {
    setTodos(todos.filter((_, i) => i !== index));
  }

  return (
    <div>
      <h1>Todo App</h1>

      {/* input */}
      <input
        type="text"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
      />

      {/* add button */}
      <button onClick={addTodo}>Add</button>

      {/* list */}
      {todos.map((item, index) => (
        <div key={index}>
          {item}
          <button onClick={() => deleteTodo(index)}>X</button>
        </div>
      ))}
    </div>
  );
}

export default App;
