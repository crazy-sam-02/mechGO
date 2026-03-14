const express = require('express');
const { z } = require('zod');
const { getProfile, updateProfile, addVehicle } = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateRequest');

const router = express.Router();

const profileUpdateSchema = z.object({
  name: z.string().min(2).optional(),
  phone: z.string().optional(),
  email: z.string().email().optional(),
  password: z
    .string()
    .min(8)
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
      'Password must contain uppercase, lowercase, number, and special character',
    )
    .optional(),
  notificationPrefs: z
    .object({
      push: z.boolean().optional(),
      email: z.boolean().optional(),
      sms: z.boolean().optional(),
    })
    .optional(),
});

const vehicleSchema = z.object({
  type: z.string().min(2),
  brand: z.string().min(2),
  model: z.string().min(1),
  year: z.number().int().min(1900),
});

router.use(authMiddleware);
router.get('/profile', getProfile);
router.put('/profile', validateRequest(profileUpdateSchema), updateProfile);
router.post('/vehicle', validateRequest(vehicleSchema), addVehicle);

module.exports = router;
