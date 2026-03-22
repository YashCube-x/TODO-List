import axios from "axios";

const BASE_URL = "http://localhost:3000/api";

// GET tasks
export const getTasks = async () => {
  return axios.get(`${BASE_URL}/tasks`);
};

// POST task
export const createTask = async (taskData) => {
  return axios.post(`${BASE_URL}/tasks`, taskData);
};

// DELETE task
export const deleteTask = async (id) => {
  return axios.delete(`${BASE_URL}/tasks/${id}`);
};

// UPDATE task
export const updateTask = async (id, data) => {
  return axios.put(`${BASE_URL}/tasks/${id}`, data);
};
