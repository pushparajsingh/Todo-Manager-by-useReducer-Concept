import { useReducer, useState } from "react";
import "./App.css";

const initialState = {
  todos: []
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_TODO":
      return {
        ...state,
        todos: [
          ...state.todos,
          { id: Date.now(), text: action.payload, completed: false }
        ]
      };

    case "TOGGLE_TODO":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        )
      };

    case "DELETE_TODO":
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload)
      };

    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (!input.trim()) return;

    dispatch({
      type: "ADD_TODO",
      payload: input
    });

    setInput("");
  };

  const completedCount = state.todos.filter(t => t.completed).length;

  return (
    <div className="container">
      <h1>Todo Manager</h1>

      <div className="inputBox">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter todo..."
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <ul>
        {state.todos.map((todo) => (
          <li key={todo.id} className={todo.completed ? "done" : ""}>
            <span onClick={() => dispatch({ type: "TOGGLE_TODO", payload: todo.id })}>
              {todo.text}
            </span>

            <button
              className="delete"
              onClick={() => dispatch({ type: "DELETE_TODO", payload: todo.id })}
            >
              X
            </button>
          </li>
        ))}
      </ul>

      <div className="stats">
        Total: {state.todos.length} | Completed: {completedCount}
      </div>
    </div>
  );
}

export default App;