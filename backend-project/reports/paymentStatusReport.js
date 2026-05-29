const Payment = require('../models/Payment');

const getPaymentStatusReport = async (req, res) => {
  try {
    const { startDate, endDate, status } = req.query;

    const filter = {};

    if (startDate || endDate) {
      filter.paidAt = {};
      if (startDate) {
        const s = new Date(startDate);
        s.setHours(0, 0, 0, 0);
        filter.paidAt.$gte = s;
      }
      if (endDate) {
        const e = new Date(endDate);
        e.setHours(23, 59, 59, 999);
        filter.paidAt.$lte = e;
      }
    }

    if (status) {
      filter.status = status;
    }

    const payments = await Payment.find(filter)
      .populate('customer', 'name email phone')
      .populate('order', 'totalAmount')
      .sort({ paidAt: -1 });

    const summary = {
      total: payments.length,
      totalAmount: payments.reduce((sum, p) => sum + p.amount, 0),
      byStatus: {
        pending: payments.filter(p => p.status === 'pending').length,
        completed: payments.filter(p => p.status === 'completed').length,
        failed: payments.filter(p => p.status === 'failed').length,
        refunded: payments.filter(p => p.status === 'refunded').length,
      },
    };

    res.json({ summary, payments });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getPaymentStatusReport };
