const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');
const { getMessages, saveMessage } = require('./db');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST'],
  },
});

const PORT = 8081;
const users = new Map();

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/messages', (req, res) => {
  res.json(getMessages());
});

app.get('/api/users', (_req, res) => {
  res.json(Array.from(users.values()));
});

io.on('connection', (socket) => {
  console.log('a user connected with id', socket.id);

  socket.on('join', (username) => {
    const trimmed = username?.trim();
    if (!trimmed) return;

    users.set(socket.id, trimmed);
    socket.data.username = trimmed;

    socket.emit('message_history', getMessages());
    io.emit('user_list', Array.from(users.values()));
    io.emit('system_message', `${trimmed} joined the chat`);
  });

  socket.on('send_message', (content) => {
    const username = socket.data.username;
    const trimmed = content?.trim();
    if (!username || !trimmed) return;

    const message = saveMessage(username, trimmed);
    io.emit('new_message', message);
  });

  socket.on('disconnect', () => {
    const username = users.get(socket.id);
    if (username) {
      users.delete(socket.id);
      io.emit('user_list', Array.from(users.values()));
      io.emit('system_message', `${username} left the chat`);
    }
    console.log('user disconnected', socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
