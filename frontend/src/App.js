import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Volunteers from "./pages/Volunteers";
import Navbar from "./components/Navbar";
import MedicineTracker from "./pages/MedicineTracker";
import SOSButton from "./components/SOSButton";


function App() {
  const [user, setUser] = useState(null);

  // Load user from localStorage on app mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  return (
    <Router>
      <Navbar user={user} setUser={setUser} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/login"
          element={<Login setUser={(userData) => {
            setUser(userData);
            localStorage.setItem("user", JSON.stringify(userData)); // Store user
          }} />}
        />
        <Route path="/register" element={<Register />} />
        {user && (
          <>
            <Route path="/dashboard" element={<Dashboard user={user} />} />
            <Route path="/tasks" element={<Tasks user={user} />} />
            <Route path="/volunteers" element={<Volunteers user={user} />} />
            {user.role === "elderly" && (<Route path="/prescriptions" element={<MedicineTracker user={user} />} />)}
         

          </>
        )}
      </Routes>
      {user && <SOSButton user={user} />}
    </Router>
  );
}

export default App;

