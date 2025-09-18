const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

const PORT = process.env.PORT || 3000;

// Servir archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Ruta principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Array para almacenar usuarios conectados
let users = [];

// Manejar conexiones de Socket.io
io.on('connection', (socket) => {
  console.log('Usuario conectado:', socket.id);

  // Cuando un usuario se une al chat
  socket.on('join', (username) => {
    const user = {
      id: socket.id,
      username: username
    };
    users.push(user);
    
    // Notificar a todos que un usuario se unió
    socket.broadcast.emit('user joined', {
      username: username,
      message: `${username} se ha unido al chat`
    });
    
    // Enviar lista de usuarios conectados
    io.emit('users list', users);
    
    console.log(`${username} se unió al chat`);
  });

  // Manejar mensajes del chat
  socket.on('chat message', (data) => {
    const user = users.find(u => u.id === socket.id);
    if (user) {
      const messageData = {
        username: user.username,
        message: data.message,
        timestamp: new Date().toLocaleTimeString()
      };
      
      // Enviar mensaje a todos los usuarios
      io.emit('chat message', messageData);
      console.log(`Mensaje de ${user.username}: ${data.message}`);
    }
  });

  // Cuando un usuario se desconecta
  socket.on('disconnect', () => {
    const userIndex = users.findIndex(u => u.id === socket.id);
    if (userIndex !== -1) {
      const username = users[userIndex].username;
      users.splice(userIndex, 1);
      
      // Notificar a todos que un usuario se desconectó
      socket.broadcast.emit('user left', {
        username: username,
        message: `${username} ha dejado el chat`
      });
      
      // Actualizar lista de usuarios
      io.emit('users list', users);
      
      console.log(`${username} se desconectó del chat`);
    }
  });
});

server.listen(PORT, () => {
  console.log(`Servidor ejecutándose en puerto ${PORT}`);
});
