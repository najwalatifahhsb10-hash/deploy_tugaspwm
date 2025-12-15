import React, { useState } from "react";
import "./TodoList.css";

const TodoList = () => {
  // state utama
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [filter, setFilter] = useState("all"); // all, active, completed

  // tambah todo baru
  const handleAddTodo = () => {
    if (inputValue.trim() === "") return;
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setInputValue("");
  };

  // toggle selesai / belum
  const handleToggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // hapus todo
  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // filter daftar todo
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  // hitung statistik
  const totalTodos = todos.length;
  const activeTodos = todos.filter((t) => !t.completed).length;

  return (
    <div className="todo-container">
      <h2>📝 Todo List</h2>

      {/* input todo baru */}
      <div className="todo-input">
        <input
          type="text"
          placeholder="Tambah kegiatan..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAddTodo()}
        />
        <button onClick={handleAddTodo}>Tambah</button>
      </div>

      {/* filter */}
      <div className="todo-filters">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          Semua
        </button>
        <button
          className={filter === "active" ? "active" : ""}
          onClick={() => setFilter("active")}
        >
          Aktif
        </button>
        <button
          className={filter === "completed" ? "active" : ""}
          onClick={() => setFilter("completed")}
        >
          Selesai
        </button>
      </div>

      {/* daftar todo */}
      <ul className="todo-list">
        {filteredTodos.length === 0 ? (
          <p className="no-todo">Belum ada kegiatan</p>
        ) : (
          filteredTodos.map((todo) => (
            <li key={todo.id} className={todo.completed ? "completed" : ""}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleToggleComplete(todo.id)}
              />
              <span>{todo.text}</span>
              <button className="delete-btn" onClick={() => handleDelete(todo.id)}>
                ×
              </button>
            </li>
          ))
        )}
      </ul>

      {/* statistik */}
      <div className="todo-stats">
        <p>Total: {totalTodos}</p>
        <p>Aktif: {activeTodos}</p>
        <p>Selesai: {totalTodos - activeTodos}</p>
      </div>
    </div>
  );
};

export default TodoList;

