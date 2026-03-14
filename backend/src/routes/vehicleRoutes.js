const express = require('express');
const { z } = require('zod');
const { createVehicle, getVehicles, deleteVehicle } = require('../controllers/vehicleController');
const authMiddleware = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateRequest');

const router = express.Router();

const vehicleSchema = z.object({
  type: z.string().min(2),
  brand: z.string().min(2),
  model: z.string().min(1),
  year: z.number().int().min(1900),
  plateNumber: z.string().optional(),
});

router.use(authMiddleware);
router.post('/', validateRequest(vehicleSchema), createVehicle);
router.get('/', getVehicles);
router.delete('/:id', deleteVehicle);

module.exports = router;
