import Booking from "../models/Booking.js";
import Service from "../models/Service.js";
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

// Verify token middleware function
const verifyToken = (req) => {
  const authHeader = req.headers.authorization;
  console.log('Booking - Authorization header:', authHeader);
  const token = authHeader && authHeader.split(" ")[1];
  console.log('Booking - Extracted token:', token ? 'Present' : 'Missing');
  if (!token) {
    return { error: "Access Token missing", status: 401 };
  }
  try {
    const decoded = jwt.verify(token, process.env.ACCESS_SECRET);
    console.log('Booking - Token decoded successfully:', decoded);
    return { userId: decoded.userId };
  } catch (error) {
    console.log('Booking - Token verification failed:', error.message);
    return { error: "Invalid or expired access token", status: 403 };
  }
};

// Create a new booking
export const createBooking = async (req, res) => {
  try {
    // Verify token and get userId
    const tokenResult = verifyToken(req);
    if (tokenResult.error) {
      return res.status(tokenResult.status).json({ message: tokenResult.error });
    }

    console.log('Booking - Received request body:', req.body);
    const { serviceId, bookingDate, bookingTime, specialInstructions, serviceLocation } = req.body;

    // Validate required fields
    if (!serviceId || !bookingDate || !bookingTime) {
      console.log('Booking - Missing fields:', { serviceId: !!serviceId, bookingDate: !!bookingDate, bookingTime: !!bookingTime });
      return res.status(400).json({ message: "Service ID, booking date and time are required" });
    }

    // Get service details
    const service = await Service.findById(serviceId).populate('provider');
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    // Check if user is not the provider
    if (service.provider._id.toString() === tokenResult.userId) {
      return res.status(400).json({ message: "You cannot book your own service" });
    }

    // Get customer details
    const customer = await User.findById(tokenResult.userId);
    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }

    // Create new booking
    const newBooking = new Booking({
      service: serviceId,
      customer: tokenResult.userId,
      provider: service.provider._id,
      bookingDate: new Date(bookingDate),
      bookingTime,
      totalAmount: service.price,
      specialInstructions,
      serviceLocation,
      customerContact: {
        phone: customer.mobile,
        email: customer.email
      }
    });

    await newBooking.save();
    
    // Populate the booking with service and customer details
    const populatedBooking = await Booking.findById(newBooking._id)
      .populate('service', 'title description price duration location')
      .populate('customer', 'name email mobile')
      .populate('provider', 'name email mobile');

    res.status(201).json({ 
      message: "Booking created successfully", 
      booking: populatedBooking 
    });
  } catch (error) {
    console.error("Error creating booking:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get bookings by customer
export const getCustomerBookings = async (req, res) => {
  try {
    // Verify token and get userId
    const tokenResult = verifyToken(req);
    if (tokenResult.error) {
      return res.status(tokenResult.status).json({ message: tokenResult.error });
    }

    const bookings = await Booking.find({ customer: tokenResult.userId })
      .populate('service', 'title description price duration location image')
      .populate('provider', 'name email mobile')
      .sort({ createdAt: -1 });
    
    res.status(200).json(bookings);
  } catch (error) {
    console.error("Error fetching customer bookings:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get bookings by provider
export const getProviderBookings = async (req, res) => {
  try {
    // Verify token and get userId
    const tokenResult = verifyToken(req);
    if (tokenResult.error) {
      return res.status(tokenResult.status).json({ message: tokenResult.error });
    }

    const bookings = await Booking.find({ provider: tokenResult.userId })
      .populate('service', 'title description price duration location image')
      .populate('customer', 'name email mobile')
      .sort({ createdAt: -1 });
    
    res.status(200).json(bookings);
  } catch (error) {
    console.error("Error fetching provider bookings:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update booking status
export const updateBookingStatus = async (req, res) => {
  try {
    // Verify token and get userId
    const tokenResult = verifyToken(req);
    if (tokenResult.error) {
      return res.status(tokenResult.status).json({ message: tokenResult.error });
    }

    const { id } = req.params;
    const { status } = req.body;
    
    if (!status) {
      return res.status(400).json({ message: "Status is required" });
    }

    // Find booking and check if user is the provider
    const booking = await Booking.findById(id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    
    if (booking.provider.toString() !== tokenResult.userId) {
      return res.status(403).json({ message: "Not authorized to update this booking" });
    }
    
    // Update booking status
    const updatedBooking = await Booking.findByIdAndUpdate(
      id, 
      { status }, 
      { new: true, runValidators: true }
    ).populate('service', 'title description price duration location')
     .populate('customer', 'name email mobile')
     .populate('provider', 'name email mobile');
    
    res.status(200).json({ 
      message: "Booking status updated successfully", 
      booking: updatedBooking 
    });
  } catch (error) {
    console.error("Error updating booking status:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Accept booking (confirm)
export const acceptBooking = async (req, res) => {
  try {
    // Verify token and get userId
    const tokenResult = verifyToken(req);
    if (tokenResult.error) {
      return res.status(tokenResult.status).json({ message: tokenResult.error });
    }

    const { id } = req.params;
    
    // Find booking and check if user is the provider
    const booking = await Booking.findById(id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    
    if (booking.provider.toString() !== tokenResult.userId) {
      return res.status(403).json({ message: "Not authorized to accept this booking" });
    }
    
    // Check if booking is in pending status
    if (booking.status !== 'pending') {
      return res.status(400).json({ message: "Only pending bookings can be accepted" });
    }
    
    // Update booking status to confirmed
    const updatedBooking = await Booking.findByIdAndUpdate(
      id, 
      { status: 'confirmed' }, 
      { new: true, runValidators: true }
    ).populate('service', 'title description price duration location')
     .populate('customer', 'name email mobile')
     .populate('provider', 'name email mobile');
    
    res.status(200).json({ 
      message: "Booking accepted successfully", 
      booking: updatedBooking 
    });
  } catch (error) {
    console.error("Error accepting booking:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Cancel booking
export const cancelBooking = async (req, res) => {
  try {
    // Verify token and get userId
    const tokenResult = verifyToken(req);
    if (tokenResult.error) {
      return res.status(tokenResult.status).json({ message: tokenResult.error });
    }

    const { id } = req.params;
    
    // Find booking and check if user is the customer
    const booking = await Booking.findById(id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    
    if (booking.customer.toString() !== tokenResult.userId) {
      return res.status(403).json({ message: "Not authorized to cancel this booking" });
    }
    
    // Check if booking can be cancelled
    if (booking.status === 'completed' || booking.status === 'cancelled') {
      return res.status(400).json({ message: "Booking cannot be cancelled" });
    }
    
    // Update booking status to cancelled
    const updatedBooking = await Booking.findByIdAndUpdate(
      id, 
      { status: 'cancelled' }, 
      { new: true, runValidators: true }
    ).populate('service', 'title description price duration location')
     .populate('customer', 'name email mobile')
     .populate('provider', 'name email mobile');
    
    res.status(200).json({ 
      message: "Booking cancelled successfully", 
      booking: updatedBooking 
    });
  } catch (error) {
    console.error("Error cancelling booking:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
