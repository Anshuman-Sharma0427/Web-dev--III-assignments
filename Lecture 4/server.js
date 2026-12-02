
require('dotenv').config();

const http = require('http');
const { Server } = require('socket.io');

const app = require('./index');
const connectDB = require('./config/db');

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: '*'
    }
});

connectDB();

io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('chatMessage', (message) => {
        console.log('Message received:', message);

        io.emit('chatMessage', message);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

