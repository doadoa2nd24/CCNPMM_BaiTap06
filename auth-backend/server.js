const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./src/config/db');
const authRoutes = require('./src/routes/authRoutes');
const novelRoutes = require('./src/routes/novelRoutes'); 

dotenv.config();

const app = express();

// Kết nối MongoDB
(async () => {
  try {
    await connectDB();
    console.log('MongoDB connected successfully');
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  }
})();

// CORS
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

// Middleware xử lý JSON
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/novels', novelRoutes); // ĐĂNG KÝ ROUTE MỚI

// Test route
app.get('/', (req, res) => {
  res.status(200).send('API is running...');
});

// Middleware bắt lỗi
app.use((err, req, res, next) => {
  console.error('Error stack:', err.stack);
  res.status(500).json({ message: 'Internal Server Error' });
});

// Khởi động server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
