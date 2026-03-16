import React, { useEffect, useState } from "react";
import axios from "axios";

const Todo = () => {

  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  // Get auth token from localStorage
  const getToken = () => localStorage.getItem("token");

  // Get data
  const getTodos = async () => {
    const res = await axios.get("http://localhost:3000/api/todos", {
      headers: { Authorization: `Bearer ${getToken()}` }
    });
    setTodos(res.data);
  };

  useEffect(() => {
    getTodos();
  }, []);

  // Add todo
  const addTodo = async () => {
    await axios.post("http://localhost:3000/api/todos", 
      { title: task, description: "" },
      { headers: { Authorization: `Bearer ${getToken()}` } }
    );
    setTask("");
    getTodos();
  };

  // Delete todo
  const deleteTodo = async (id) => {
    await axios.delete(`http://localhost:3000/api/todos/${id}`, {
      headers: { Authorization: `Bearer ${getToken()}` }
    });
    getTodos();
  };

  return (
    <div>
      <h2>Todo List</h2>

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />

      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>
            {todo.title}
            <button onClick={() => deleteTodo(todo._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;