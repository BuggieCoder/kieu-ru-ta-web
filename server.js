'use strict';

const path = require('path');
const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');

const app = express();
app.use(cors());

// Serve static files from /public and the legacy HTML if present
const PUBLIC_DIR = path.join(__dirname, 'public');
app.use(express.static(PUBLIC_DIR));

// Backwards compatibility: serve existing HTML if user opens root
app.get('/', (req, res) => {
  const legacy = path.join(__dirname, 'kieu_ru_ta_game.html');
  res.sendFile(legacy);
});

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*'
  }
});

// --- In-memory room store ---
// NOTE: For production use a persistent store (Redis/DB)
const rooms = new Map();

function createRoom(code) {
  if (rooms.has(code)) return rooms.get(code);
  const room = {
    code,
    createdAt: Date.now(),
    players: [], // [{id, name, avatar}]
    deckSeed: Math.random(), // to derive same shuffle across clients
    readerIndex: 0,
    state: 'lobby' // lobby | playing | finished
  };
  rooms.set(code, room);
  return room;
}

function getOrCreateRoom(code) {
  return rooms.get(code) || createRoom(code);
}

io.on('connection', (socket) => {
  socket.on('room:create', ({ code, name, avatar }) => {
    const room = getOrCreateRoom(code);
    if (room.players.length >= 2) {
      socket.emit('room:error', { message: 'Room full' });
      return;
    }
    const player = { id: socket.id, name, avatar };
    room.players.push(player);
    socket.join(code);
    io.to(code).emit('room:update', room);
    socket.emit('room:joined', { room, selfId: socket.id });
  });

  socket.on('room:join', ({ code, name, avatar }) => {
    const room = rooms.get(code);
    if (!room) {
      socket.emit('room:error', { message: 'Room not found' });
      return;
    }
    if (room.players.length >= 2) {
      socket.emit('room:error', { message: 'Room full' });
      return;
    }
    const player = { id: socket.id, name, avatar };
    room.players.push(player);
    socket.join(code);
    io.to(code).emit('room:update', room);
    socket.emit('room:joined', { room, selfId: socket.id });
  });

  socket.on('game:start', ({ code }) => {
    const room = rooms.get(code);
    if (!room) return;
    room.state = 'playing';
    room.readerIndex = 0;
    io.to(code).emit('game:started', { room });
  });

  socket.on('game:readNext', ({ code, index }) => {
    const room = rooms.get(code);
    if (!room) return;
    room.readerIndex = index;
    io.to(code).emit('game:verse', { index });
  });

  socket.on('game:selectCard', ({ code, playerId, cardId }) => {
    io.to(code).emit('game:cardSelected', { playerId, cardId });
  });

  socket.on('disconnect', () => {
    for (const [code, room] of rooms) {
      const idx = room.players.findIndex(p => p.id === socket.id);
      if (idx !== -1) {
        room.players.splice(idx, 1);
        io.to(code).emit('room:update', room);
        if (room.players.length === 0) {
          rooms.delete(code);
        }
        break;
      }
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});


