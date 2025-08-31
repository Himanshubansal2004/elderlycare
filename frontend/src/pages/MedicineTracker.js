import { useEffect, useState } from "react";
import axios from "axios";
import Select from "react-select";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


const API_URL = "http://localhost:5000/api/prescriptions";

//const userId = localStorage.getItem("userId");

const MedicineTracker = ({ user }) => {
  const [medicines, setMedicines] = useState([]);
  const [newMedicine, setNewMedicine] = useState({
    medicineName: "",
    dosage: "",
    timing: "",
    startDate: "",
    endDate: "",
    userId: user ? user._id : "",
  });

  const timingsOptions = [
    { value: "Morning", label: "Morning" },
    { value: "Afternoon", label: "Afternoon" },
    { value: "Evening", label: "Evening" },
  ];

  // useEffect(() => {
  //   if (user) {
  //     axios.get(`${API_URL}/${user._id}`).then((res) => setMedicines(res.data));
  //   }
  // }, [user]);

  useEffect(() => {
    const uid = user?._id || localStorage.getItem("userId");
    if (uid) {
      axios.get(`${API_URL}/${uid}`).then((res) => setMedicines(res.data));
    }
  }, [user]);
  

 
  
  const handleAddMedicine = async (e) => {
    e.preventDefault();
  
    const medicineToSend = {
      ...newMedicine,
      userId: user._id,
    };
  
    console.log("📤 Sending to backend:", medicineToSend);
  
    try {
      const res = await axios.post(API_URL, medicineToSend);
      toast.success("Medicine added successfully!");
      console.log("✅ Response:", res.data);
      setMedicines([...medicines, res.data]);
  
      setNewMedicine({
        medicineName: "",
        dosage: "",
        timing: "",
        startDate: "",
        endDate: "",
      });
    } catch (error) {
      toast.error("Failed to add medicine!");
      console.error("❌ Error response:", error.response?.data || error.message);
    }
  };
  

  return (
    <div className="container">
      <h2>Medicine Tracker</h2>
      <form onSubmit={handleAddMedicine}>
        <input
          type="text"
          placeholder="Medicine Name"
          value={newMedicine.medicineName}
          onChange={(e) => setNewMedicine({ ...newMedicine, medicineName: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Dosage (e.g., 500mg)"
          value={newMedicine.dosage}
          onChange={(e) => setNewMedicine({ ...newMedicine, dosage: e.target.value })}
          required
        />
        <Select
          options={timingsOptions}
          onChange={(selected) => setNewMedicine({ ...newMedicine, timing: selected.value })}
        />
        <input
          type="date"
          value={newMedicine.startDate}
          onChange={(e) => setNewMedicine({ ...newMedicine, startDate: e.target.value })}
          required
        />
        <input
          type="date"
          value={newMedicine.endDate}
          onChange={(e) => setNewMedicine({ ...newMedicine, endDate: e.target.value })}
          required
        />
        <button type="submit">Add Medicine</button>
      </form>

      <h3>Prescriptions</h3>
      <ul>
        {medicines.map((med, index) => (
          <li key={index}>
            {med.medicineName} - {med.dosage} ({med.timing})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MedicineTracker;
