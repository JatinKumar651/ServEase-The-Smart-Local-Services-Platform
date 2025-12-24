import Service from "../models/Service.js";
import Booking from "../models/Booking.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

// Verify token middleware function
const verifyToken = (req) => {
  const authHeader = req.headers.authorization;
  console.log('Authorization header:', authHeader);
  const token = authHeader && authHeader.split(" ")[1];
  console.log('Extracted token:', token ? 'Present' : 'Missing');
  if (!token) {
    return { error: "Access Token missing", status: 401 };
  }
  try {
    const decoded = jwt.verify(token, process.env.ACCESS_SECRET);
    console.log('Token decoded successfully:', decoded);
    return { userId: decoded.userId };
  } catch (error) {
    console.log('Token verification failed:', error.message);
    return { error: "Invalid or expired access token", status: 403 };
  }
};

// Create a new service
export const createService = async (req, res) => {
  try {
    // Verify token and get userId
    const tokenResult = verifyToken(req);
    if (tokenResult.error) {
      return res.status(tokenResult.status).json({ message: tokenResult.error });
    }

    console.log('Received request body:', req.body);
    const { title, description, category, price, duration, location, image } = req.body;

    // Validate required fields
    if (!title || !description || !category || !price || !duration || !location) {
      console.log('Missing fields:', { title: !!title, description: !!description, category: !!category, price: !!price, duration: !!duration, location: !!location });
      return res.status(400).json({ message: "All required fields must be provided" });
    }

    // Create new service
    const newService = new Service({
      title,
      description,
      category,
      price,
      duration,
      location,
      image: image || "https://via.placeholder.com/300",
      provider: tokenResult.userId
    });

    await newService.save();
    res.status(201).json({ message: "Service created successfully", service: newService });
  } catch (error) {
    console.error("Error creating service:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get all services
export const getAllServices = async (req, res) => {
  try {
    const services = await Service.find({ isAvailable: true })
      .populate('provider', 'name email')
      .sort({ createdAt: -1 });
    
    res.status(200).json(services);
  } catch (error) {
    console.error("Error fetching services:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get services by category
export const getServicesByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const services = await Service.find({ category, isAvailable: true })
      .populate('provider', 'name email')
      .sort({ createdAt: -1 });
    
    res.status(200).json(services);
  } catch (error) {
    console.error("Error fetching services by category:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get service by ID
export const getServiceById = async (req, res) => {
  try {
    const { id } = req.params;
    const service = await Service.findById(id)
      .populate('provider', 'name email mobile')
      .populate('reviews.user', 'name email');
    
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }
    
    res.status(200).json(service);
  } catch (error) {
    console.error("Error fetching service:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get services by provider
export const getServicesByProvider = async (req, res) => {
  try {
    // Verify token and get userId
    const tokenResult = verifyToken(req);
    if (tokenResult.error) {
      return res.status(tokenResult.status).json({ message: tokenResult.error });
    }

    const services = await Service.find({ provider: tokenResult.userId })
      .sort({ createdAt: -1 });
    
    res.status(200).json(services);
  } catch (error) {
    console.error("Error fetching provider services:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update a service
export const updateService = async (req, res) => {
  try {
    // Verify token and get userId
    const tokenResult = verifyToken(req);
    if (tokenResult.error) {
      return res.status(tokenResult.status).json({ message: tokenResult.error });
    }

    const { id } = req.params;
    const updates = req.body;
    
    // Find service and check if user is the provider
    const service = await Service.findById(id);
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }
    
    if (service.provider.toString() !== tokenResult.userId) {
      return res.status(403).json({ message: "Not authorized to update this service" });
    }
    
    // Update service
    const updatedService = await Service.findByIdAndUpdate(
      id, 
      updates, 
      { new: true, runValidators: true }
    );
    
    res.status(200).json({ message: "Service updated successfully", service: updatedService });
  } catch (error) {
    console.error("Error updating service:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Delete a service
export const deleteService = async (req, res) => {
  try {
    // Verify token and get userId
    const tokenResult = verifyToken(req);
    if (tokenResult.error) {
      return res.status(tokenResult.status).json({ message: tokenResult.error });
    }

    const { id } = req.params;
    
    // Find service and check if user is the provider
    const service = await Service.findById(id);
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }
    
    if (service.provider.toString() !== tokenResult.userId) {
      return res.status(403).json({ message: "Not authorized to delete this service" });
    }
    
    // Delete service
    await Service.findByIdAndDelete(id);
    
    res.status(200).json({ message: "Service deleted successfully" });
  } catch (error) {
    console.error("Error deleting service:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Add a review to a service
export const addReview = async (req, res) => {
  try {
    // Verify token and get userId
    const tokenResult = verifyToken(req);
    if (tokenResult.error) {
      return res.status(tokenResult.status).json({ message: tokenResult.error });
    }

    const { id } = req.params;
    const { rating, text } = req.body;

    // Validate required fields
    if (!rating) {
      return res.status(400).json({ message: "Rating is required" });
    }

    // Check if rating is valid
    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5" });
    }

    // Check if user has booked this service and it's confirmed or completed
    const booking = await Booking.findOne({
      service: id,
      customer: tokenResult.userId,
      status: { $in: ['confirmed', 'completed'] }
    });

    if (!booking) {
      return res.status(403).json({ message: "You can only review services you have booked and confirmed" });
    }

    // Check if user has already reviewed this service
    const service = await Service.findById(id);
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    console.log("Service reviews:", service.reviews);
    console.log("Current user ID:", tokenResult.userId);

    const existingReview = service.reviews.find(
      review => review.user && review.user.toString() === tokenResult.userId
    );

    if (existingReview) {
      return res.status(400).json({ message: "You have already reviewed this service" });
    }

    // Add review
    service.reviews.push({
      user: tokenResult.userId,
      text: text || "",
      rating
    });

    // Update service rating
    const totalRating = service.reviews.reduce((sum, review) => sum + review.rating, 0);
    service.rating = totalRating / service.reviews.length;

    await service.save();

    // Populate the review with user details
    const updatedService = await Service.findById(id)
      .populate('provider', 'name email mobile')
      .populate('reviews.user', 'name email');

    res.status(201).json({
      message: "Review added successfully",
      service: updatedService
    });
  } catch (error) {
    console.error("Error adding review:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update a review
export const updateReview = async (req, res) => {
  try {
    // Verify token and get userId
    const tokenResult = verifyToken(req);
    if (tokenResult.error) {
      return res.status(tokenResult.status).json({ message: tokenResult.error });
    }

    const { id } = req.params;
    const { rating, text } = req.body;

    // Validate required fields
    if (!rating) {
      return res.status(400).json({ message: "Rating is required" });
    }

    // Check if rating is valid
    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5" });
    }

    // Find service and review
    const service = await Service.findById(id);
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    const reviewIndex = service.reviews.findIndex(
      review => review.user.toString() === tokenResult.userId
    );

    if (reviewIndex === -1) {
      return res.status(404).json({ message: "Review not found" });
    }

    // Update review
    service.reviews[reviewIndex].rating = rating;
    service.reviews[reviewIndex].text = text || service.reviews[reviewIndex].text;
    service.reviews[reviewIndex].date = Date.now();

    // Update service rating
    const totalRating = service.reviews.reduce((sum, review) => sum + review.rating, 0);
    service.rating = totalRating / service.reviews.length;

    await service.save();

    // Populate the review with user details
    const updatedService = await Service.findById(id)
      .populate('provider', 'name email mobile')
      .populate('reviews.user', 'name email');

    res.status(200).json({
      message: "Review updated successfully",
      service: updatedService
    });
  } catch (error) {
    console.error("Error updating review:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Delete a review
export const deleteReview = async (req, res) => {
  try {
    // Verify token and get userId
    const tokenResult = verifyToken(req);
    if (tokenResult.error) {
      return res.status(tokenResult.status).json({ message: tokenResult.error });
    }

    const { id } = req.params;

    // Find service and review
    const service = await Service.findById(id);
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    const reviewIndex = service.reviews.findIndex(
      review => review.user.toString() === tokenResult.userId
    );

    if (reviewIndex === -1) {
      return res.status(404).json({ message: "Review not found" });
    }

    // Remove review
    service.reviews.splice(reviewIndex, 1);

    // Update service rating
    if (service.reviews.length > 0) {
      const totalRating = service.reviews.reduce((sum, review) => sum + review.rating, 0);
      service.rating = totalRating / service.reviews.length;
    } else {
      service.rating = 0;
    }

    await service.save();

    res.status(200).json({
      message: "Review deleted successfully",
      service
    });
  } catch (error) {
    console.error("Error deleting review:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};