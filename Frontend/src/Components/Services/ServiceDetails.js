import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from './ServiceDetails.module.css';
import { FaStar, FaMapMarkerAlt, FaClock, FaUser, FaPhone, FaEnvelope, FaCalendarAlt } from 'react-icons/fa';
import ReviewForm from './ReviewForm';
import ReviewList from './ReviewList';

const ServiceDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingError, setBookingError] = useState('');
  const [canReview, setCanReview] = useState(false);
  
  useEffect(() => {
    const fetchServiceDetails = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get(`http://localhost:3001/api/services/${id}`);
        setService(response.data);
        
        // Check if user can review this service
        const token = localStorage.getItem('accessToken');
        const userRole = localStorage.getItem('userRole');
        const userId = localStorage.getItem('userId');
        
        console.log("Current user:", { userRole, userId });
        
        if (token && userRole === 'customer') {
          try {
            // Get user's completed bookings
            const bookingsResponse = await axios.get(
              'http://localhost:3001/api/bookings/customer/me',
              {
                headers: {
                  'Authorization': `Bearer ${token}`
                }
              }
            );
            
            console.log("User bookings:", bookingsResponse.data);
            
            // Check if user has confirmed/completed booking for this service
            const hasEligibleBooking = bookingsResponse.data.some(
              booking => booking.service._id === id && (booking.status === 'confirmed' || booking.status === 'completed')
            );
            
            console.log("Has eligible booking:", hasEligibleBooking);
            
            // Check if user has already reviewed this service
            const hasReviewed = response.data.reviews && response.data.reviews.some(
              review => review.user && review.user._id === userId
            );
            
            console.log("Has already reviewed:", hasReviewed);
            
            // User can review if they have completed booking and haven't reviewed yet
            const canReviewService = hasEligibleBooking && !hasReviewed;
            console.log("Can review service:", canReviewService);
            
            setCanReview(canReviewService);
          } catch (error) {
            console.error('Error checking review eligibility:', error);
          }
        }
      } catch (err) {
        setError('Failed to fetch service details. Please try again later.');
        console.error('Error fetching service details:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchServiceDetails();
  }, [id]);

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

  const handleBookService = async (e) => {
    e.preventDefault();
    setBookingError('');
    
    // Check if user is logged in
    const token = localStorage.getItem('accessToken');
    if (!token) {
      setBookingError('You must be logged in to book a service');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
      return;
    }
    
    // Check if user role is customer
    const userRole = localStorage.getItem('userRole');
    if (userRole !== 'customer') {
      setBookingError('Only customers can book services');
      return;
    }
    
    // Validate booking date and time
    if (!bookingDate || !bookingTime) {
      setBookingError('Please select both date and time for your booking');
      return;
    }
    
    const bookingData = {
      serviceId: service._id,
      bookingDate,
      bookingTime,
      specialInstructions: '',
      serviceLocation: {
        address: '',
        city: service.location,
        pincode: ''
      }
    };
    
    try {

      const response = await axios.post(
        'http://localhost:3001/api/bookings',
        bookingData,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.status === 201) {
        setBookingSuccess(true);
        setBookingDate('');
        setBookingTime('');
        
        // Don't set canReview to true immediately - it should only be true for completed bookings
        // The canReview state is set in the useEffect based on booking status
        
        // Reset success message after 3 seconds
        setTimeout(() => {
          setBookingSuccess(false);
        }, 3000);
      }
    } catch (error) {
      console.error('Booking error:', error);
      if (error.response && error.response.status === 401) {
        // Token expired, try to refresh
        try {
          const refreshRes = await axios.get(
            'http://localhost:3001/api/auth/refresh',
            { withCredentials: true }
          );
          const newAccessToken = refreshRes.data.accessToken;
          localStorage.setItem('accessToken', newAccessToken);
          
          // Retry booking with new token
          const retryResponse = await axios.post(
            'http://localhost:3001/api/bookings',
            bookingData,
            {
              headers: {
                'Authorization': `Bearer ${newAccessToken}`,
                'Content-Type': 'application/json'
              }
            }
          );
          
          if (retryResponse.status === 201) {
            setBookingSuccess(true);
            setBookingDate('');
            setBookingTime('');
            setTimeout(() => {
              setBookingSuccess(false);
            }, 3000);
          }
        } catch (refreshError) {
          setBookingError('Your session has expired. Please login again.');
          setTimeout(() => {
            navigate('/login');
          }, 2000);
        }
      } else {
        setBookingError(error.response?.data?.message || 'Failed to book service. Please try again.');
      }
    }
  };

  if (isLoading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loader}></div>
        <p>Loading service details...</p>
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

  if (!service) {
    return (
      <div className={styles.errorContainer}>
        <p className={styles.errorMessage}>Service not found</p>
        <button 
          className={styles.retryButton}
          onClick={() => navigate('/services')}
        >
          Back to Services
        </button>
      </div>
    );
  }

  return (
    <div className={styles.serviceDetailsContainer}>
      <div className={styles.serviceDetailsHeader}>
        <button 
          className={styles.backButton}
          onClick={() => navigate('/services')}
        >
          &larr; Back to Services
        </button>
        <h1 className={styles.serviceTitle}>{service.title}</h1>
      </div>
      
      <div className={styles.serviceDetailsContent}>
        <div className={styles.serviceImageContainer}>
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
          
          <div className={styles.serviceRating}>
            {renderStars(service.rating || 0)}
            <span>({service.reviews?.length || 0} reviews)</span>
          </div>
        </div>
        
        <div className={styles.serviceInfo}>
          <div className={styles.serviceSection}>
            <h2 className={styles.sectionTitle}>Description</h2>
            <p className={styles.serviceDescription}>{service.description}</p>
          </div>
          
          <div className={styles.serviceSection}>
            <h2 className={styles.sectionTitle}>Details</h2>
            <div className={styles.serviceDetailsGrid}>
              <div className={styles.detailItem}>
                <FaMapMarkerAlt className={styles.detailIcon} />
                <div>
                  <h3>Location</h3>
                  <p>{service.location}</p>
                </div>
              </div>
              
              <div className={styles.detailItem}>
                <FaClock className={styles.detailIcon} />
                <div>
                  <h3>Duration</h3>
                  <p>{service.duration} {service.duration === 1 ? 'hour' : 'hours'}</p>
                </div>
              </div>
              
              <div className={styles.detailItem}>
                <div className={styles.priceTag}>
                  <span className={styles.currency}>₹</span>
                  <span className={styles.amount}>{service.price}</span>
                </div>
                <div>
                  <h3>Price</h3>
                  <p>Per service</p>
                </div>
              </div>
            </div>
          </div>
          
          {service.provider && (
            <div className={styles.serviceSection}>
              <h2 className={styles.sectionTitle}>Service Provider</h2>
              <div className={styles.providerInfo}>
                <div className={styles.providerAvatar}>
                  <FaUser />
                </div>
                <div className={styles.providerDetails}>
                  <h3>{service.provider.name}</h3>
                  <div className={styles.providerContact}>
                    <div>
                      <FaEnvelope />
                      <span>{service.provider.email}</span>
                    </div>
                    {service.provider.mobile && (
                      <div>
                        <FaPhone />
                        <span>{service.provider.mobile}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div className={styles.serviceSection}>
            <h2 className={styles.sectionTitle}>Book This Service</h2>
            {bookingSuccess && (
              <div className={styles.successMessage}>
                <p>Booking successful! The service provider will contact you soon.</p>
              </div>
            )}
            
            {bookingError && (
              <div className={styles.errorMessage}>
                <p>{bookingError}</p>
              </div>
            )}
            
            <form className={styles.bookingForm} onSubmit={handleBookService}>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="bookingDate">
                    <FaCalendarAlt /> Select Date
                  </label>
                  <input
                    type="date"
                    id="bookingDate"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>
                
                <div className={styles.formGroup}>
                  <label htmlFor="bookingTime">
                    <FaClock /> Select Time
                  </label>
                  <input
                    type="time"
                    id="bookingTime"
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    required
                  />
                </div>
              </div>
              
              <button type="submit" className={styles.bookButton}>
                Book Now
              </button>
            </form>
          </div>
          
          <div className={styles.serviceSection}>
             <h2 className={styles.sectionTitle}>
               Reviews
               {service.reviews && service.reviews.length > 0 && (
                 <span className={styles.ratingBadge}>
                   <FaStar /> {service.rating.toFixed(1)}
                 </span>
               )}
             </h2>
             
             <ReviewList reviews={service.reviews || []} />
             
             {/* Only show review form for customers with confirmed/completed bookings */}
             {localStorage.getItem('accessToken') && localStorage.getItem('userRole') === 'customer' && canReview && (
               <ReviewForm 
                 serviceId={service._id} 
                 onReviewAdded={(updatedService) => setService(updatedService)}
               />
             )}
             
             {/* Show message if customer is logged in but can't review */}
             {localStorage.getItem('accessToken') && localStorage.getItem('userRole') === 'customer' && !canReview && (
               <div className={styles.reviewMessage}>
                 <p>You can only review services you have booked and confirmed.</p>
               </div>
             )}
           </div>
          {/* End of review section */}
        </div>
      </div>
    </div>
  );
};

export default ServiceDetails;