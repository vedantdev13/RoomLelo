import express from 'express';
import { createVisit, getVisits, updateVisitStatus } from '../controllers/visitController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .post(protect, createVisit)
  .get(protect, getVisits);

router.route('/:id')
  .put(protect, updateVisitStatus);

export default router;
