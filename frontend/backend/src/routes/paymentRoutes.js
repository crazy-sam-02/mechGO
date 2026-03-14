const express = require('express');
const { z } = require('zod');
const { createPayment, getPaymentsByBooking } = require('../controllers/paymentController');
const authMiddleware = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateRequest');

const router = express.Router();

const createSchema = z.object({
  bookingId: z.string().min(6),
  amount: z.number().positive(),
  currency: z.string().optional(),
  method: z.string().min(2),
  status: z.enum(['pending', 'success', 'failed', 'refunded']).optional(),
  providerTxnId: z.string().optional(),
});

router.use(authMiddleware);
router.post('/', validateRequest(createSchema), createPayment);
router.get('/:bookingId', getPaymentsByBooking);

module.exports = router;
