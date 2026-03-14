const express = require('express');
const { z } = require('zod');
const { createTicket, getTickets } = require('../controllers/supportController');
const authMiddleware = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateRequest');

const router = express.Router();

const createSchema = z.object({
  bookingId: z.string().optional(),
  category: z.string().min(2),
  message: z.string().min(2).optional(),
});

router.use(authMiddleware);
router.post('/', validateRequest(createSchema), createTicket);
router.get('/', getTickets);

module.exports = router;
