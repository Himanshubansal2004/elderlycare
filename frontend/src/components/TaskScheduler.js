import { useState, useEffect } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { showNotification } from "../utils/notifications";

function TaskScheduler({ user }) {
  const [date, setDate] = useState(new Date());
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch(`/api/tasks/${user?._id}`)
      .then((res) => res.json())
      .then((data) => setTasks(data));
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: user._id, title: task, date }),
    });

    if (response.ok) {
      showNotification("Task Scheduled", `Task "${task}" added`);
      setTasks([...tasks, { title: task, date }]);
      setTask("");
    }
  };

  return (
    <div>
      <h2>Schedule a Task</h2>
      <Calendar onChange={setDate} value={date} />
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Task Name"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          required
        />
        <button type="submit">Add Task</button>
      </form>
      <h3>Upcoming Tasks</h3>
      <ul>
        {tasks.map((t, i) => (
          <li key={i}>{t.title} - {new Date(t.date).toLocaleString()}</li>
        ))}
      </ul>
    </div>
  );
}

export default TaskScheduler;

