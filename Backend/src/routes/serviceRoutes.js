import express from 'express';
import {
  createService,
  getAllServices,
  getServicesByCategory,
  getServiceById,
  getServicesByProvider,
  updateService,
  deleteService,
  addReview,
  updateReview,
  deleteReview
} from '../controllers/ServiceController.js';

const router = express.Router();

// Create a new service
router.post('/', createService);

// Get all services
router.get('/', getAllServices);

// Get services by category
router.get('/category/:category', getServicesByCategory);

// Get services by provider (current user) - MUST come before /:id route
router.get('/provider/me', getServicesByProvider);

// Get service by ID
router.get('/:id', getServiceById);

// Update a service
router.put('/:id', updateService);

// Delete a service
router.delete('/:id', deleteService);

// Add a review to a service
router.post('/:id/reviews', addReview);

// Update a review
router.put('/:id/reviews', updateReview);

// Delete a review
router.delete('/:id/reviews', deleteReview);

export default router;