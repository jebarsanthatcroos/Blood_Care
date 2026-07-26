const http = require('http');
const mongoose = require('mongoose');
const { Server } = require('socket.io');
const app = require('./app');
require('dotenv').config();

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: [
      'http://localhost:3000',
      'http://localhost:3001',
      'http://localhost:3002',
      'http://localhost:3003',
    ],
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

app.set('io', io);

io.on('connection', (socket) => {
  console.log(`🔌 Connected: ${socket.id}`);

  socket.on('join_admin', () => {
    socket.join('admin_room');
    console.log(`👮 Admin joined`);
  });

  socket.on('join_tracking', (data) => {
    socket.join(`tracking_${data.requestId}`);
    console.log(`📍 Joined room: ${data.requestId}`);
  });

  socket.on('update_location', (data) => {
    io.to('admin_room').emit('location_updated', data);
    io.to(`tracking_${data.requestId}`).emit('location_updated', data);
    console.log(`📍 Location: ${data.lat}, ${data.lng}`);
  });

  socket.on('journey_status', (data) => {
    io.to('admin_room').emit('journey_status_updated', data);
    io.to(`tracking_${data.requestId}`).emit('journey_status_updated', data);
  });

  socket.on('join_donor', (data) => {
    socket.join(`donor:${data.donorId}`);
    console.log(`🩸 Donor joined: donor:${data.donorId}`);
  });

  socket.on('disconnect', () => {
    console.log(`🔌 Disconnected: ${socket.id}`);
  });
});

const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://localhost:27017/bloodcare';

  try {
    await mongoose.connect(mongoUri);
    console.log('✅ MongoDB Connected');
    console.log(mongoUri);
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  }
};

connectDB();

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🩸 BloodCare Server running on port ${PORT}`);
});
