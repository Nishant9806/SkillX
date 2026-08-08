const express = require('express');
require('dotenv').config();

const cors = require('cors');
const mongoose = require('mongoose');
const http = require('http'); 
const { Server } = require('socket.io'); 
const Message = require('./models/Message'); 

const app = express();
const port = process.env.PORT || 3001; 

app.use(cors());
app.use(express.json());

// --- ROUTES ---
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

const resourceRoutes = require('./routes/resources');
app.use('/api/resources', resourceRoutes);

const messageRoutes = require('./routes/messages');
app.use('/api/messages', messageRoutes);

// 👇 NEW: Register Group Routes
const groupRoutes = require('./routes/groups');
app.use('/api/groups', groupRoutes);

// --- SOCKET.IO ---
const server = http.createServer(app); 
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL,
    methods: ["GET", "POST"],
  },
});


io.on('connection', (socket) => {
  console.log(`User Connected: ${socket.id}`);

  // GLOBAL CHAT
  socket.on("send_message", (data) => {
    socket.broadcast.emit("receive_message", data); 
  });

  // JOIN ROOM (Works for both Private and Group chats)
  socket.on("join_room", (roomId) => {
    socket.join(roomId);
    console.log(`User joined room: ${roomId}`);
  });

  // PRIVATE MESSAGES
  socket.on("send_private_message", async (data) => {
    const { sender, recipient, text, roomId } = data;
    try {
      const newMessage = new Message({ sender, recipient, text });
      await newMessage.save();
      io.to(roomId).emit("receive_private_message", newMessage); 
    } catch (err) {
      console.error("Error saving message:", err);
    }
  });

  // 👇 NEW: GROUP MESSAGES
  socket.on("send_group_message", async (data) => {
    const { sender, groupId, text } = data;
    try {
      // Save with groupId
      const newMessage = new Message({ sender, groupId, text });
      await newMessage.save();

      // Emit to the specific group room
      io.to(groupId).emit("receive_group_message", newMessage);
    } catch (err) {
      console.error("Error saving group message:", err);
    }
  });

  socket.on('disconnect', () => {
    console.log(`User Disconnected: ${socket.id}`);
  });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Successfully connected to MongoDB Atlas");
    server.listen(port, () => {
      console.log(`Backend server running on http://localhost:${port}`);
    });
  })
  .catch(err => {
    console.error("FATAL ERROR:", err.message);
    process.exit(1); 
  });