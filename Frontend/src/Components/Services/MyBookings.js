import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import styles from './Services.module.css';
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaUser, FaPhone, FaEnvelope, FaCheckCircle, FaTimesCircle, FaSpinner, FaSync } from 'react-icons/fa';
import { toast } from 'react-toastify';

const MyBookings = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBookings = async () => {
      setIsLoading(true);
      try {
        const token = localStorage.getItem('accessToken');
        if (!token) {
          setError('You must be logged in to view bookings');
          setTimeout(() => {
            navigate('/login');
          }, 2000);
          return;
        }

        const response = await axios.get(
          'http://localhost:3001/api/bookings/customer/me',
          {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          }
        );
        setBookings(response.data);
      } catch (err) {
        if (err.response && err.response.status === 401) {
          // Token expired, try to refresh
          try {
            const refreshRes = await axios.get(
              'http://localhost:3001/api/auth/refresh',
              { withCredentials: true }
            );
            const newAccessToken = refreshRes.data.accessToken;
            localStorage.setItem('accessToken', newAccessToken);
            
            // Retry with new token
            const retryResponse = await axios.get(
              'http://localhost:3001/api/bookings/customer/me',
              {
                headers: {
                  'Authorization': `Bearer ${newAccessToken}`
                }
              }
            );
            setBookings(retryResponse.data);
          } catch (refreshError) {
            setError('Your session has expired. Please login again.');
            setTimeout(() => {
              navigate('/login');
            }, 2000);
          }
        } else {
          setError('Failed to fetch bookings. Please try again later.');
          console.error('Error fetching bookings:', err);
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchBookings();
  }, [navigate]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#f39c12';
      case 'confirmed': return '#3498db';
      case 'in_progress': return '#9b59b6';
      case 'completed': return '#27ae60';
      case 'cancelled': return '#e74c3c';
      default: return '#95a5a6';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <FaCheckCircle />;
      case 'cancelled': return <FaTimesCircle />;
      default: return <FaSpinner />;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      const token = localStorage.getItem('accessToken');
      const response = await axios.put(
        `http://localhost:3001/api/bookings/${bookingId}/cancel`,
        {},
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );

      if (response.status === 200) {
        // Update the booking in the state
        setBookings(bookings.map(booking => 
          booking._id === bookingId 
            ? { ...booking, status: 'cancelled' }
            : booking
        ));
        alert('Booking cancelled successfully');
      }
    } catch (error) {
      console.error('Error cancelling booking:', error);
      alert('Failed to cancel booking. Please try again.');
    }
  };

  if (isLoading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loader}></div>
        <p>Loading your bookings...</p>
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
        <h1 className={styles.servicesTitle}>My Bookings</h1>
        <p className={styles.servicesSubtitle}>Track your service bookings</p>
      </div>
      
      {bookings.length === 0 ? (
        <div className={styles.noResults}>
          <h3>No bookings found</h3>
          <p>You haven't booked any services yet. <button onClick={() => navigate('/services')} style={{background: 'none', border: 'none', color: '#007bff', cursor: 'pointer', textDecoration: 'underline'}}>Browse services</button> to get started!</p>
        </div>
      ) : (
        <div className={styles.servicesGrid}>
          {bookings.map(booking => (
            <div key={booking._id} className={styles.serviceCard}>
              <div className={styles.serviceContent}>
                <h3 className={styles.serviceTitle}>{booking.service?.title || 'Booking'}</h3>
                
                <div className={styles.serviceDetails}>
                  <div className={styles.serviceLocation}>
                    <FaCalendarAlt />
                    <span>{formatDate(booking.bookingDate)}</span>
                  </div>
                  
                  <div className={styles.serviceDuration}>
                    <FaClock />
                    <span>{booking.bookingTime}</span>
                  </div>

                  <div className={styles.serviceLocation}>
                    <FaMapMarkerAlt />
                    <span>{booking.service?.location || 'N/A'}</span>
                  </div>

                  <div className={styles.serviceLocation}>
                    <FaUser />
                    <span>{booking.provider?.name || 'N/A'}</span>
                  </div>

                  <div className={styles.serviceLocation}>
                    <FaPhone />
                    <span>{booking.provider?.mobile || 'N/A'}</span>
                  </div>

                  <div className={styles.serviceLocation}>
                    <FaEnvelope />
                    <span>{booking.provider?.email || 'N/A'}</span>
                  </div>
                </div>
                
                <div className={styles.serviceFooter}>
                  <div className={styles.servicePrice}>
                    <span className={styles.currency}>₹</span>
                    <span className={styles.amount}>{booking.totalAmount || 0}</span>
                  </div>
                  
                  <div className={styles.serviceButtons}>
                    <div 
                      className={styles.statusBadge}
                      style={{ 
                        backgroundColor: getStatusColor(booking.status),
                        color: 'white',
                        padding: '5px 10px',
                        borderRadius: '15px',
                        fontSize: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px'
                      }}
                    >
                      {getStatusIcon(booking.status || 'pending')}
                      {booking.status ? booking.status.charAt(0).toUpperCase() + booking.status.slice(1) : 'Pending'}
                    </div>
                    <button
                      className={styles.viewDetailsButton}
                      onClick={() => navigate(`/my-bookings/${booking._id}`, { state: booking })}
                    >
                      View Details
                    </button>
                    
                    {booking.status === 'pending' && (
                      <button 
                        className={styles.cancelButton}
                        onClick={() => handleCancelBooking(booking._id)}
                        style={{
                          backgroundColor: '#e74c3c',
                          color: 'white',
                          border: 'none',
                          padding: '8px 16px',
                          borderRadius: '4px',
                          cursor: 'pointer'
                        }}
                      >
                        Cancel Booking
                      </button>
                    )}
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

export default MyBookings;

