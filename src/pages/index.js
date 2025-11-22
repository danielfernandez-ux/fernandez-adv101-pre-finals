"use client";

import { useState } from "react";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("todo");
  const [search, setSearch] = useState("");

  const addTodo = () => {
    if (!text.trim()) return;

    if (editingId !== null) {
      // Update existing
      setTodos(
        todos.map(t =>
          t.id === editingId ? { ...t, text } : t
        )
      );
      setEditingId(null);
    } else {
      // Create new
      setTodos([
        ...todos,
        { id: Date.now(), text, completed: false }
      ]);
    }

    setText("");
  };

  const deleteTodo = id => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const toggleComplete = id => {
    setTodos(
      todos.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const startEdit = todo => {
    setEditingId(todo.id);
    setText(todo.text);
  };

  const filteredTodos = todos.filter(t => {
    if (filter === "todo" && t.completed) return false;
    if (filter === "completed" && !t.completed) return false;
    if (!t.text.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white dark:bg-neutral-900 shadow-lg rounded-lg">
      <h1 className="text-3xl font-bold text-center mb-6">To-Do App</h1>

      {/* Search */}
      <input
        className="w-full p-2 mb-4 border rounded dark:bg-neutral-800 dark:border-neutral-700"
        placeholder="Search tasks..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {/* Add / Update */}
      <div className="flex gap-2 mb-4">
        <input
          className="flex-1 p-2 border rounded dark:bg-neutral-800 dark:border-neutral-700"
          placeholder="Enter task..."
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <button
          onClick={addTodo}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded"
        >
          {editingId ? "Update" : "Add"}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setFilter("todo")}
          className={`px-4 py-2 rounded ${
            filter === "todo"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 dark:bg-neutral-700"
          }`}
        >
          To Do
        </button>

        <button
          onClick={() => setFilter("completed")}
          className={`px-4 py-2 rounded ${
            filter === "completed"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 dark:bg-neutral-700"
          }`}
        >
          Completed
        </button>
      </div>

      {/* Todo List */}
      <div className="space-y-3">
        {filteredTodos.map(todo => (
          <div
            key={todo.id}
            className="flex justify-between items-center p-3 border rounded dark:bg-neutral-800 dark:border-neutral-700"
          >
            <span
              className={`${todo.completed ? "line-through text-gray-500" : ""}`}
            >
              {todo.text}
            </span>

            <div className="flex gap-2">
              <button
                onClick={() => startEdit(todo)}
                className="px-2 py-1 text-sm bg-yellow-500 hover:bg-yellow-600 text-white rounded"
              >
                Edit
              </button>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="px-2 py-1 text-sm bg-red-600 hover:bg-red-700 text-white rounded"
              >
                Delete
              </button>
              <button
                onClick={() => toggleComplete(todo.id)}
                className="px-2 py-1 text-sm bg-green-600 hover:bg-green-700 text-white rounded"
              >
                {todo.completed ? "Undo" : "Done"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredTodos.length === 0 && (
        <p className="text-center text-gray-500 mt-6">No tasks found.</p>
      )}
    </div>
  );
}
