import express from 'express';
import { getProfile, updateProfile, getLicenses } from '../controllers/user.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.use(protect);
router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.get('/licenses', getLicenses);

export default router;
