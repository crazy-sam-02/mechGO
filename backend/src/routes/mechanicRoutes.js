const express = require('express');
const { z } = require('zod');
const {
  getMechanics,
  getMechanicById,
  getNearby,
  updateStatus,
} = require('../controllers/mechanicController');
const { getMechanicReviews } = require('../controllers/reviewController');
const authMiddleware = require('../middleware/authMiddleware');
const requireRole = require('../middleware/roleMiddleware');
const validateRequest = require('../middleware/validateRequest');

const router = express.Router();

const statusSchema = z.object({
  mechanicId: z.string().min(6).optional(),
  status: z.enum(['online', 'offline', 'busy']).optional(),
  location: z
    .object({
      lat: z.number().optional(),
      lng: z.number().optional(),
      accuracy: z.number().optional(),
    })
    .optional(),
});

router.get('/', getMechanics);
router.get('/nearby', getNearby);
router.get('/:id', getMechanicById);
router.get('/:id/reviews', getMechanicReviews);
router.put(
  '/status',
  authMiddleware,
  requireRole('mechanic', 'admin'),
  validateRequest(statusSchema),
  updateStatus,
);

module.exports = router;
