const express = require('express');
const { z } = require('zod');
const {
  createBooking,
  getBookings,
  getBookingById,
  updateBookingStatus,
  deleteBooking,
} = require('../controllers/bookingController');
const authMiddleware = require('../middleware/authMiddleware');
const requireRole = require('../middleware/roleMiddleware');
const validateRequest = require('../middleware/validateRequest');

const router = express.Router();

const createSchema = z.object({
  mechanicId: z.string().optional(),
  vehicleId: z.string().min(6),
  serviceType: z.string().min(2).optional(),
  issueDescription: z.string().min(5),
  location: z.object({
    address: z.string().min(5),
    lat: z.number().optional(),
    lng: z.number().optional(),
  }),
  scheduleAt: z.string().datetime().optional(),
  pricing: z
    .object({
      estimate: z.number().optional(),
      final: z.number().optional(),
      surgeMultiplier: z.number().optional(),
      couponId: z.string().optional(),
    })
    .optional(),
});

const statusSchema = z.object({
  status: z.enum([
    'pending',
    'accepted',
    'en_route',
    'arrived',
    'in_progress',
    'completed',
    'cancelled',
  ]),
});

router.use(authMiddleware);
router.post('/', validateRequest(createSchema), createBooking);
router.get('/', getBookings);
router.get('/:id', getBookingById);
router.put(
  '/:id/status',
  requireRole('mechanic', 'admin'),
  validateRequest(statusSchema),
  updateBookingStatus,
);
router.delete('/:id', deleteBooking);

module.exports = router;
