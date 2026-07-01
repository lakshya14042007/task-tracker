import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/tasks";

const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});


export const fetchTasks = async () => {
  const res = await api.get("/");
  return res.data.data;
};

export const createTask = async (taskData) => {
  const res = await api.post("/", taskData);
  return res.data.data;
};

export const updateTask = async (id, taskData) => {
  const res = await api.put(`/${id}`, taskData);
  return res.data.data;
};

export const deleteTask = async (id) => {
  const res = await api.delete(`/${id}`);
  return res.data.data;
};

export default api;
