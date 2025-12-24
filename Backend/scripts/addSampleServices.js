import mongoose from 'mongoose';
import Service from '../src/models/Service.js';
import User from '../src/models/User.js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URL)
.then(() => console.log('MongoDB Connected for sample services script'))
.catch(err => {
  console.error('MongoDB Connection Error:', err);
  process.exit(1);
});

// Sample services data with simplified structure
const sampleServices = [
  {
    title: "Professional House Cleaning",
    description: "Comprehensive house cleaning service including dusting, vacuuming, mopping, bathroom cleaning, and kitchen cleaning. We use eco-friendly products and provide exceptional attention to detail.",
    category: "home_maintenance",
    price: 80,
    duration: "3 hours",
    location: "City Center",
    image: "https://via.placeholder.com/300",
    isAvailable: true,
    rating: 4.8,
    reviews: [
      {
        user: null, // Will be set dynamically
        rating: 5,
        text: "Excellent service! My house has never been cleaner.",
        date: new Date()
      },
      {
        user: null, // Will be set dynamically
        rating: 4.5,
        text: "Very thorough cleaning, would recommend!",
        date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // 7 days ago
      }
    ]
  },
  {
    title: "Expert Plumbing Repair",
    description: "Professional plumbing services for all your needs. We handle leaky faucets, clogged drains, toilet repairs, pipe installations, and more. Available for emergency calls 24/7.",
    category: "home_maintenance",
    price: 95,
    duration: "2 hours",
    location: "Downtown",
    image: "https://via.placeholder.com/300",
    isAvailable: true,
    rating: 4.6,
    reviews: [
      {
        user: null, // Will be set dynamically
        rating: 5,
        text: "Fixed my leaky pipe quickly and professionally.",
        date: new Date()
      },
      {
        user: null, // Will be set dynamically
        rating: 4.2,
        text: "Good service but a bit pricey.",
        date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000) // 14 days ago
      }
    ]
  },
  {
    title: "Personal Fitness Training",
    description: "Customized fitness programs designed to meet your specific goals. Whether you're looking to lose weight, build muscle, or improve overall fitness, our certified trainers will help you achieve results.",
    category: "beauty",
    price: 60,
    duration: "1 hour",
    location: "Fitness Center",
    image: "https://via.placeholder.com/300",
    isAvailable: true,
    rating: 4.9,
    reviews: [
      {
        user: null, // Will be set dynamically
        rating: 5,
        text: "Amazing trainer! I've seen great results in just a month.",
        date: new Date()
      },
      {
        user: null, // Will be set dynamically
        rating: 4.8,
        text: "Very knowledgeable and motivating. Highly recommend!",
        date: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000) // 21 days ago
      }
    ]
  },
  {
    title: "Professional Photography Session",
    description: "Capture your special moments with our professional photography services. We specialize in portraits, family photos, events, and product photography. High-quality editing included.",
    category: "other",
    price: 150,
    duration: "2 hours",
    location: "Studio",
    image: "https://via.placeholder.com/300",
    isAvailable: true,
    rating: 4.7,
    reviews: [
      {
        user: null, // Will be set dynamically
        rating: 5,
        text: "Incredible photos! The photographer was creative and professional.",
        date: new Date()
      },
      {
        user: null, // Will be set dynamically
        rating: 4.5,
        text: "Great experience and beautiful results.",
        date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) // 30 days ago
      }
    ]
  },
  {
    title: "Web Development and Design",
    description: "Custom website development and design services for businesses and individuals. We create responsive, user-friendly websites optimized for search engines and conversions.",
    category: "electronics_repair",
    price: 500,
    duration: "40 hours",
    location: "Remote",
    image: "https://via.placeholder.com/300",
    isAvailable: true,
    rating: 4.9,
    reviews: [
      {
        user: null, // Will be set dynamically
        rating: 5,
        text: "Excellent work! My website looks amazing and works perfectly.",
        date: new Date()
      },
      {
        user: null, // Will be set dynamically
        rating: 4.8,
        text: "Great communication and delivered on time. Very satisfied!",
        date: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000) // 45 days ago
      }
    ]
  }
];

async function addSampleServices() {
  try {
    // Create a sample provider if none exists
    let provider = await User.findOne({ role: 'service_provider' });
    
    if (!provider) {
      console.log('Creating a sample service provider...');
      provider = await User.create({
        name: 'Service Provider',
        email: 'provider@example.com',
        mobile: '9876543210',
        password: 'password123',
        role: 'service_provider'
      });
      console.log('Sample service provider created successfully');
    }
    
    // Create a sample customer if none exists
    let customer = await User.findOne({ role: 'customer' });
    
    if (!customer) {
      console.log('Creating a sample customer...');
      customer = await User.create({
        name: 'Customer',
        email: 'customer@example.com',
        mobile: '9876543211',
        password: 'password123',
        role: 'customer'
      });
      console.log('Sample customer created successfully');
    }
    
    // Delete existing services (optional, comment out if you want to keep existing services)
    await Service.deleteMany({});
    console.log('Existing services deleted');
    
    // Create simplified services with string locations instead of GeoJSON
    const simplifiedServices = sampleServices.map(service => {
      // Create a new service object with simplified location as string
      return {
        ...service,
        provider: provider._id,
        location: String(service.location), // Ensure location is a string
        reviews: service.reviews.map(review => ({
          ...review,
          user: customer._id
        }))
      };
    });
    
    // Insert sample services
    await Service.insertMany(simplifiedServices);
    console.log(`${simplifiedServices.length} sample services added successfully`);
    
    // Disconnect from MongoDB
    mongoose.disconnect();
    console.log('MongoDB disconnected');
  } catch (error) {
    console.error('Error adding sample services:', error);
    process.exit(1);
  }
}

// Run the function
addSampleServices();