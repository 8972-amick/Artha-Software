import express from 'express';
import { body, validationResult } from 'express-validator';
import { submit } from '../controllers/contact.controller.js';

const router = express.Router();

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
};

router.post('/', [
  body('name').trim().notEmpty(),
  body('email').isEmail(),
  body('message').trim().notEmpty(),
], validate, submit);

export default router;
