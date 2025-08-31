import axios from "axios";

const API_URL = "http://localhost:5000/api/tasks";

// Fetch all tasks
export const getTasks = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to fetch tasks";
  }
};

// Create a new task
export const createTask = async (taskData) => {
  try {
    const response = await axios.post(API_URL, taskData);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to create task";
  }
};

// Update a task
export const updateTask = async (taskId, updatedData) => {
  try {
    const response = await axios.put(`${API_URL}/${taskId}`, updatedData);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to update task";
  }
};

// Delete a task
export const deleteTask = async (taskId) => {
  try {
    await axios.delete(`${API_URL}/${taskId}`);
    return "Task deleted successfully";
  } catch (error) {
    throw error.response?.data?.message || "Failed to delete task";
  }
};
