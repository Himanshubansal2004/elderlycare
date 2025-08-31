import { useEffect } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000"); // adjust if hosted

const SOSButton = ({ user }) => {
  useEffect(() => {
    if (user && user._id) {
      socket.emit("register", user._id); // Register for alerts
    }
  }, [user]);

  const sendSOS = () => {
    if (!user || !user._id) {
      alert("Please login first");
      return;
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const payload = {
            userId: user._id,
            name: user.name,
            role: user.role,
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            timestamp: new Date().toISOString(),
          };
          socket.emit("sos_alert", payload);
          alert("🚨 SOS alert sent!");
        },
        (error) => {
          console.error("Geolocation error:", error);
          alert("Failed to get location.");
        }
      );
    } else {
      alert("Geolocation not supported");
    }
  };

  return (
    <button
      onClick={sendSOS}
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        backgroundColor: "red",
        color: "white",
        padding: "15px 25px",
        borderRadius: "50%",
        fontSize: "20px",
        border: "none",
        cursor: "pointer",
        zIndex: 1000,
      }}
    >
      SOS
    </button>
  );
};

export default SOSButton;
