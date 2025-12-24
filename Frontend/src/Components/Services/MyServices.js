import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import styles from './Services.module.css';
import { FaStar, FaMapMarkerAlt, FaClock, FaEdit, FaTrash, FaPlus } from 'react-icons/fa';

const MyServices = () => {
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMyServices = async () => {
      setIsLoading(true);
      try {
        const token = localStorage.getItem('accessToken');
        
        if (!token) {
          setError('You must be logged in to view your services');
          setIsLoading(false);
          return;
        }

        const response = await axios.get(
          'http://localhost:3001/api/services/provider/me',
          {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          }
        );
        
        setServices(response.data);
      } catch (err) {
        setError('Failed to fetch your services. Please try again later.');
        console.error('Error fetching services:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMyServices();
  }, []);

  const handleDeleteService = async (serviceId) => {
    if (!window.confirm('Are you sure you want to delete this service?')) {
      return;
    }
    
    try {
      const token = localStorage.getItem('accessToken');
      
      await axios.delete(
        `http://localhost:3001/api/services/${serviceId}`,
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );
      
      // Remove the deleted service from the state
      setServices(services.filter(service => service._id !== serviceId));
    } catch (err) {
      console.error('Error deleting service:', err);
      alert('Failed to delete service. Please try again.');
    }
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
        <p>Loading your services...</p>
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
      <div className={styles.servicesHeader}>
        <h1 className={styles.servicesTitle}>My Services</h1>
        <p className={styles.servicesSubtitle}>Manage your service listings</p>
      </div>
      
      <div className={styles.addServiceButtonContainer}>
        <Link to="/add-service" className={styles.addServiceButton}>
          <FaPlus /> Add New Service
        </Link>
      </div>
      
      {services.length === 0 ? (
        <div className={styles.noResults}>
          <h3>You haven't added any services yet</h3>
          <p>Click the "Add New Service" button to get started</p>
        </div>
      ) : (
        <div className={styles.servicesGrid}>
          {services.map(service => (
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
                  
                  <div className={styles.serviceActions}>
                    <button 
                      className={`${styles.actionButton} ${styles.editButton}`}
                      onClick={() => window.location.href = `/edit-service/${service._id}`}
                    >
                      <FaEdit />
                    </button>
                    <button 
                      className={`${styles.actionButton} ${styles.deleteButton}`}
                      onClick={() => handleDeleteService(service._id)}
                    >
                      <FaTrash />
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

export default MyServices;