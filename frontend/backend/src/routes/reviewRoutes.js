const express = require('express');
const { z } = require('zod');
const { createReview, getMechanicReviews } = require('../controllers/reviewController');
const authMiddleware = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateRequest');

const router = express.Router();

const createSchema = z.object({
  bookingId: z.string().min(6),
  mechanicId: z.string().min(6),
  rating: z.number().min(1).max(5),
  comment: z.string().optional(),
  tipAmount: z.number().optional(),
});

router.post('/', authMiddleware, validateRequest(createSchema), createReview);
router.get('/mechanics/:id', getMechanicReviews);

module.exports = router;
