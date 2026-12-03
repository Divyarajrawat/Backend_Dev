const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });
const PORT = process.env.PORT || 3015;

app.use(express.static(__dirname));

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  socket.on("join_room", ({ username, room }) => {
    socket.data.username = username || "Anonymous";
    socket.data.room = room || "general";
    socket.join(socket.data.room);
    io.to(socket.data.room).emit("system_message", {
      text: `${socket.data.username} joined #${socket.data.room}`,
      time: new Date().toLocaleTimeString()
    });
  });

  socket.on("chat_message", ({ text }) => {
    const room = socket.data.room || "general";
    io.to(room).emit("chat_message", {
      username: socket.data.username || "Anonymous",
      text,
      room,
      time: new Date().toLocaleTimeString()
    });
  });

  socket.on("typing", (isTyping) => {
    const room = socket.data.room || "general";
    socket.to(room).emit("typing", { username: socket.data.username, isTyping });
  });

  socket.on("disconnect", () => {
    if (socket.data.room && socket.data.username) {
      io.to(socket.data.room).emit("system_message", {
        text: `${socket.data.username} left #${socket.data.room}`,
        time: new Date().toLocaleTimeString()
      });
    }
  });
});

server.listen(PORT, () => {
  console.log(`Socket.IO Chat server listening at http://localhost:${PORT}`);
});
