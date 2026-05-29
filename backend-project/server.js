const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');
const { getDailyReport } = require('./reports/dailyReport');
const { getPaymentStatusReport } = require('./reports/paymentStatusReport');
const authRoutes = require('./routes/authRoutes');
const customerRoutes = require('./routes/customerRoutes');
const orderRoutes = require('./routes/orderRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const { protect } = require('./middleware/authMiddleware');

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Customer Order Payment Management API' });
});

app.use('/api/auth', authRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payments', paymentRoutes);

app.get('/api/reports/daily', protect, getDailyReport);
app.get('/api/reports/payment-status', protect, getPaymentStatusReport);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5789;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
