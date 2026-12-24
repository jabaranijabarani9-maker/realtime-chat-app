const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const helmet = require("helmet");
require("dotenv").config();

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(helmet());
app.use(express.static("public"));

io.on("connection", (socket) => {
  socket.on("join_room", ({ user, room }) => {
    socket.join(room);
    socket.to(room).emit("chat_message", {
      user: "System",
      text: `${user} joined ${room}`
    });
  });

  socket.on("chat_message", ({ user, room, text }) => {
    if (!text || !text.trim()) return;
    io.to(room).emit("chat_message", { user, text: text.trim() });
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Server running on ${PORT}`));
