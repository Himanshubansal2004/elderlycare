const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const http = require("http");
const socketIo = require("socket.io");
const cron = require("node-cron");

dotenv.config();
const app = express();
const server = http.createServer(app);
const io = socketIo(server, { cors: { origin: "*" } });

// Middleware
app.use(express.json());
app.use(cors());

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Models
const Task = require("./models/taskModel");
const Prescription = require("./models/prescriptionModel");

// Store connected clients
let clients = {};

io.on("connection", (socket) => {
  console.log("⚡ New client connected:", socket.id);

  // Register user for notifications
  socket.on("register", (userId) => {
    clients[userId] = socket.id;
  });

  socket.on("sos", ({ senderId, location, name }) => {
    console.log(`🆘 SOS received from ${senderId} (${name})`);

    // Broadcast SOS to all other connected users (e.g. family & volunteers)
    Object.entries(clients).forEach(([userId, sockId]) => {
      if (userId !== senderId) {
        io.to(sockId).emit("sosAlert", {
          senderId,
          name,
          location,
          timestamp: new Date(),
        });
      }
    });
  });

  socket.on("disconnect", () => {
    console.log("❌ Client disconnected:", socket.id);
    Object.keys(clients).forEach((key) => {
      if (clients[key] === socket.id) delete clients[key];
    });
  });
});


// Routes
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/tasks", require("./routes/taskRoutes"));
app.use("/api/volunteers", require("./routes/volunteerRoutes"));
app.use("/api/prescriptions", require("./routes/prescriptionRoutes"));

// Default route
app.get("/", (req, res) => {
  res.send("✅ Elderly Care & Task Assistance API is running");
});

// Start the server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
