import { useEffect, useState } from "react";
import axios from "axios";

const Tasks = ({ user }) => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ title: "", date: "" });

  // Fetch tasks on component mount
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/tasks");
        setTasks(response.data);
      } catch (error) {
        console.error("Error fetching tasks:", error);
      }
    };

    fetchTasks();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setNewTask({ ...newTask, [e.target.name]: e.target.value });
  };

  // Add new task
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!newTask.title || !newTask.date) {
      alert("Please fill in all fields.");
      return;
    }

    const userId = user?._id || user?.id || localStorage.getItem("userId");

 

if (!userId) {
  console.error("User not logged in or missing ID.");
  alert("You must be logged in to add a task.");
  return;
}

    // if (!user || !user._id) {
    //   console.error("User not logged in or missing ID.");
    //   alert("You must be logged in to add a task.");
    //   return;
    // }

    try {
      const response = await axios.post("http://localhost:5000/api/tasks", {
        userId,  // Ensure user ID is sent
        title: newTask.title,
        date: newTask.date,
      });

      setTasks([...tasks, response.data]); // Update UI
      setNewTask({ title: "", date: "" }); // Clear form
    } catch (error) {
      console.error("Error adding task:", error.response?.data || error);
      alert("Failed to add task. Check console for errors.");
    }
  };

  return (
    <div>
      <h2>Scheduled Tasks</h2>

      {/* Task Form */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Enter task"
          value={newTask.title}
          onChange={handleChange}
          required
        />
        <input
          type="datetime-local"
          name="date"
          value={newTask.date}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Task</button>
      </form>

      {/* Task List */}
      <ul>
        {tasks.map((task) => (
          <li key={task._id}>
            {task.title} - {new Date(task.date).toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Tasks;
