const express = require('express');
const { z } = require('zod');
const {
  createAddress,
  getAddresses,
  updateAddress,
  deleteAddress,
} = require('../controllers/addressController');
const authMiddleware = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateRequest');

const router = express.Router();

const addressSchema = z.object({
  label: z.enum(['home', 'work', 'other']).optional(),
  address: z.string().min(5),
  lat: z.number().optional(),
  lng: z.number().optional(),
  isDefault: z.boolean().optional(),
});

router.use(authMiddleware);
router.post('/', validateRequest(addressSchema), createAddress);
router.get('/', getAddresses);
router.put('/:id', validateRequest(addressSchema.partial()), updateAddress);
router.delete('/:id', deleteAddress);

module.exports = router;
