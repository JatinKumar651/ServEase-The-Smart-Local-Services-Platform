import express from 'express';
import { createBooking, getCustomerBookings, getProviderBookings, updateBookingStatus, cancelBooking, acceptBooking } from '../controllers/BookingController.js';

const router = express.Router();

// Create a new booking
router.post('/', createBooking);

// Get all bookings for a customer
router.get('/customer', getCustomerBookings);
router.get('/customer/me', getCustomerBookings);

// Get all bookings for a service provider
router.get('/provider', getProviderBookings);
router.get('/provider/me', getProviderBookings);

// Update booking status
router.put('/:id/status', updateBookingStatus);

// Accept booking (confirm)
router.put('/:id/accept', acceptBooking);

// Cancel booking
router.put('/:id/cancel', cancelBooking);

export default router;

