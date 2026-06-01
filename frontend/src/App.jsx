import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/v1";

function App() {
  const [mode, setMode] = useState("login");
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [message, setMessage] = useState("");

  const [registerForm, setRegisterForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [loginForm, setLoginForm] = useState({
    email: "",
    password: ""
  });

  const [tasks, setTasks] = useState([]);
  const [taskForm, setTaskForm] = useState({
    title: "",
    description: "",
    status: "pending"
  });

  const authHeaders = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };

  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 3000);
  };

  const register = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/auth/register`, registerForm);
      showMessage("Registration successful. Please login.");
      setMode("login");
    } catch (error) {
      showMessage(error.response?.data?.message || "Registration failed");
    }
  };

  const login = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_URL}/auth/login`, loginForm);
      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
      showMessage("Login successful");
    } catch (error) {
      showMessage(error.response?.data?.message || "Login failed");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setTasks([]);
    showMessage("Logged out");
  };

  const fetchTasks = async () => {
    try {
      const res = await axios.get(`${API_URL}/tasks`, authHeaders);
      setTasks(res.data.tasks);
    } catch (error) {
      showMessage("Failed to load tasks");
    }
  };

  const createTask = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/tasks`, taskForm, authHeaders);

      setTaskForm({
        title: "",
        description: "",
        status: "pending"
      });

      showMessage("Task created");
      fetchTasks();
    } catch (error) {
      showMessage("Task creation failed");
    }
  };

  const updateTask = async (id, status) => {
    try {
      await axios.put(`${API_URL}/tasks/${id}`, { status }, authHeaders);
      fetchTasks();
    } catch (error) {
      showMessage("Task update failed");
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/tasks/${id}`, authHeaders);
      fetchTasks();
    } catch (error) {
      showMessage("Task delete failed");
    }
  };

  useEffect(() => {
    if (token) fetchTasks();
  }, [token]);

  // LOGIN / REGISTER UI
  if (!token) {
    return (
      <div className="page">
        <div className="auth-card">
          <h1 className="logo">TaskFlow</h1>
          <p className="subtitle">Manage your tasks efficiently</p>

          <div className="tabs">
            <button
              className={mode === "login" ? "active" : ""}
              onClick={() => setMode("login")}
            >
              Login
            </button>
            <button
              className={mode === "register" ? "active" : ""}
              onClick={() => setMode("register")}
            >
              Register
            </button>
          </div>

          {message && <div className="message">{message}</div>}

          {mode === "register" ? (
            <form onSubmit={register}>
              <input placeholder="Name" value={registerForm.name}
                onChange={(e) =>
                  setRegisterForm({ ...registerForm, name: e.target.value })
                }
              />
              <input placeholder="Email" value={registerForm.email}
                onChange={(e) =>
                  setRegisterForm({ ...registerForm, email: e.target.value })
                }
              />
              <input type="password" placeholder="Password"
                value={registerForm.password}
                onChange={(e) =>
                  setRegisterForm({ ...registerForm, password: e.target.value })
                }
              />
              <button type="submit">Create Account</button>
            </form>
          ) : (
            <form onSubmit={login}>
              <input placeholder="Email"
                value={loginForm.email}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, email: e.target.value })
                }
              />
              <input type="password" placeholder="Password"
                value={loginForm.password}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, password: e.target.value })
                }
              />
              <button type="submit">Login</button>
            </form>
          )}
        </div>
      </div>
    );
  }

  // DASHBOARD UI
  return (
    <div className="page">
      <div className="dashboard-card">
        <div className="topbar">
          <h1>My Tasks</h1>
          <button className="logout" onClick={logout}>Logout</button>
        </div>

        {message && <div className="message">{message}</div>}

        <form className="task-form" onSubmit={createTask}>
          <input
            placeholder="Task title"
            value={taskForm.title}
            onChange={(e) =>
              setTaskForm({ ...taskForm, title: e.target.value })
            }
          />
          <input
            placeholder="Description"
            value={taskForm.description}
            onChange={(e) =>
              setTaskForm({ ...taskForm, description: e.target.value })
            }
          />
          <select
            value={taskForm.status}
            onChange={(e) =>
              setTaskForm({ ...taskForm, status: e.target.value })
            }
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          <button type="submit">Add Task</button>
        </form>

        <div className="tasks">
          {tasks.length === 0 ? (
            <p className="empty">No tasks yet </p>
          ) : (
            tasks.map((task) => (
              <div className="task-card" key={task._id}>
                <div>
                  <h3>{task.title}</h3>
                  <p>{task.description}</p>

                  <span className={`status ${task.status}`}>
                    {task.status}
                  </span>
                </div>

                <div className="actions">
                  <button
                    onClick={() => updateTask(task._id, "completed")}
                  >
                    Done
                  </button>
                  <button
                    className="delete"
                    onClick={() => deleteTask(task._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;