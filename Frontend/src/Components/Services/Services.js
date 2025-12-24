import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import styles from './Services.module.css';
import { FaStar, FaMapMarkerAlt, FaClock, FaSearch, FaFilter, FaInfoCircle } from 'react-icons/fa';

const Services = () => {
  const navigate = useNavigate();
  const [services, setServices] = useState([]);
  const [filteredServices, setFilteredServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  
  const categories = [
    { id: 'all', name: 'All Services' },
    { id: 'home_maintenance', name: 'Home Maintenance' },
    { id: 'cleaning', name: 'Cleaning' },
    { id: 'electronics_repair', name: 'Electronics Repair' },
    { id: 'tutoring', name: 'Tutoring' },
    { id: 'beauty', name: 'Beauty & Wellness' },
    { id: 'other', name: 'Other' }
  ];

  useEffect(() => {
    const fetchServices = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get('http://localhost:3001/api/services');
        setServices(response.data);
        setFilteredServices(response.data);
      } catch (err) {
        setError('Failed to fetch services. Please try again later.');
        console.error('Error fetching services:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchServices();
  }, []);

  useEffect(() => {
    // Filter services based on search term and category
    const results = services.filter(service => {
      const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           service.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
    
    setFilteredServices(results);
  }, [searchTerm, selectedCategory, services]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
  };

  const handleViewDetails = (serviceId) => {
    navigate(`/services/${serviceId}`);
  };

  const handleBookService = (serviceId) => {
    // Check if user is logged in
    const token = localStorage.getItem('accessToken');
    if (!token) {
      alert('Please login to book a service');
      navigate('/login');
      return;
    }

    // For now, just show a success message
    // In a real app, this would navigate to a booking form or process the booking
    setBookingSuccess(true);
    setTimeout(() => setBookingSuccess(false), 3000);

    // You could also navigate to a booking page
    // navigate(`/book-service/${serviceId}`);
  };

  // Function to render star ratings
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <FaStar 
          key={i} 
          className={i <= rating ? styles.starFilled : styles.starEmpty} 
        />
      );
    }
    return stars;
  };

  if (isLoading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loader}></div>
        <p>Loading services...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.errorContainer}>
        <p className={styles.errorMessage}>{error}</p>
        <button 
          className={styles.retryButton}
          onClick={() => window.location.reload()}
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className={styles.servicesContainer}>
      {bookingSuccess && (
        <div className={styles.bookingSuccessMessage}>
          Service booked successfully! You will receive a confirmation shortly.
        </div>
      )}
      <div className={styles.servicesHeader}>
        <h1 className={styles.servicesTitle}>Explore Services</h1>
        <p className={styles.servicesSubtitle}>Find the perfect service for your needs</p>
      </div>
      
      <div className={styles.searchFilterContainer}>
        <div className={styles.searchContainer}>
          <FaSearch className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search services..."
            className={styles.searchInput}
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </div>
        
        <div className={styles.filterContainer}>
          <div className={styles.filterHeader}>
            <FaFilter className={styles.filterIcon} />
            <span>Filter by Category</span>
          </div>
          <div className={styles.categoryFilters}>
            {categories.map(category => (
              <button
                key={category.id}
                className={`${styles.categoryButton} ${selectedCategory === category.id ? styles.active : ''}`}
                onClick={() => handleCategoryChange(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {filteredServices.length === 0 ? (
        <div className={styles.noResults}>
          <h3>No services found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      ) : (
        <div className={styles.servicesGrid}>
          {filteredServices.map(service => (
            <div key={service._id} className={styles.serviceCard}>
              {service.image ? (
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className={styles.serviceImage} 
                />
              ) : (
                <div className={styles.servicePlaceholder}>
                  <span>{service.title.charAt(0)}</span>
                </div>
              )}
              
              <div className={styles.serviceContent}>
                <h3 className={styles.serviceTitle}>{service.title}</h3>
                
                <div className={styles.serviceRating}>
                  {renderStars(service.rating || 0)}
                  <span>({service.reviews?.length || 0} reviews)</span>
                </div>
                
                <p className={styles.serviceDescription}>{service.description}</p>
                
                <div className={styles.serviceDetails}>
                  <div className={styles.serviceLocation}>
                    <FaMapMarkerAlt />
                    <span>{service.location}</span>
                  </div>
                  
                  <div className={styles.serviceDuration}>
                    <FaClock />
                    <span>{service.duration} {service.duration === 1 ? 'hour' : 'hours'}</span>
                  </div>
                </div>
                
                <div className={styles.serviceFooter}>
                  <div className={styles.servicePrice}>
                    <span className={styles.currency}>₹</span>
                    <span className={styles.amount}>{service.price}</span>
                  </div>
                  
                  <div className={styles.serviceButtons}>
                    <button 
                      className={styles.viewDetailsButton}
                      onClick={() => handleViewDetails(service._id)}
                    >
                      <FaInfoCircle /> View Details
                    </button>
                    <button 
                      className={styles.bookButton}
                      onClick={() => handleBookService(service._id)}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Services;