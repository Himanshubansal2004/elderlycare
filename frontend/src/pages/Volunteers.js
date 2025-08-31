import { useEffect, useState } from "react";
import { getVolunteers, registerVolunteer } from "../api/volunteer";

const Volunteers = ({ user }) => {
  const [volunteers, setVolunteers] = useState([]);
  const [availability, setAvailability] = useState("");
  const [skills, setSkills] = useState("");

  useEffect(() => {
    fetchVolunteers();
  }, []);

  const fetchVolunteers = async () => {
    try {
      const data = await getVolunteers();
      setVolunteers(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleRegisterVolunteer = async () => {
    if (!availability || !skills) return alert("All fields are required");
    try {
      const newVolunteer = await registerVolunteer({ 
        userId: user._id, 
        availability, 
        skills: skills.split(",") 
      });
      setVolunteers([...volunteers, newVolunteer]);
      setAvailability("");
      setSkills("");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h2>Volunteer Management</h2>

      {/* Register as Volunteer */}
      <div>
        <h3>Register as a Volunteer</h3>
        <input 
          type="text" 
          placeholder="Availability (e.g. Weekends, Evenings)" 
          value={availability} 
          onChange={(e) => setAvailability(e.target.value)} 
        />
        <input 
          type="text" 
          placeholder="Skills (comma-separated)" 
          value={skills} 
          onChange={(e) => setSkills(e.target.value)} 
        />
        <button onClick={handleRegisterVolunteer}>Register</button>
      </div>

      {/* Volunteer List */}
      <h3>Available Volunteers</h3>
      <ul>
        {volunteers.map((vol) => (
          <li key={vol._id}>
            <p><strong>Availability:</strong> {vol.availability}</p>
            <p><strong>Skills:</strong> {vol.skills.join(", ")}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Volunteers;
