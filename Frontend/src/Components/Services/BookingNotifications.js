import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaCalendarAlt, FaUser, FaCheck, FaTimes, FaSpinner, FaInfoCircle, FaSync } from 'react-icons/fa';
import styles from './Services.module.css';

const BookingNotifications = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchBookings = useCallback(async () => {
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

      const userRole = localStorage.getItem('userRole');
      if (userRole !== 'service_provider') {
        setError('Only service providers can access this page');
        setTimeout(() => {
          navigate('/');
        }, 2000);
        return;
      }

      const response = await axios.get(
        'http://localhost:3001/api/bookings/provider/me',
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );
      
      // Filter to show only pending bookings
      const pendingBookings = response.data.filter(booking => booking.status === 'pending');
      setBookings(pendingBookings);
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
            'http://localhost:3001/api/bookings/provider/me',
            {
              headers: {
                'Authorization': `Bearer ${newAccessToken}`
              }
            }
          );
          // Filter to show only pending bookings
          const pendingBookings = retryResponse.data.filter(booking => booking.status === 'pending');
          setBookings(pendingBookings);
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
      setRefreshing(false);
    }
  }, [navigate]);

  // Handle manual refresh
  const handleRefresh = () => {
    setRefreshing(true);
    fetchBookings();
  };

  useEffect(() => {
    fetchBookings();
    
    // Set up auto-refresh every 15 seconds
    const refreshInterval = setInterval(() => {
      fetchBookings();
    }, 15000);
    
    // Clean up interval on component unmount
    return () => clearInterval(refreshInterval);
  }, [fetchBookings]);

  const handleUpdateStatus = async (bookingId, newStatus) => {
    try {
      const token = localStorage.getItem('accessToken');
      let endpoint = `http://localhost:3001/api/bookings/${bookingId}/status`;
      let payload = { status: newStatus };
      
      // Use the new accept endpoint for confirmations
      if (newStatus === 'confirmed') {
        endpoint = `http://localhost:3001/api/bookings/${bookingId}/accept`;
        payload = {};
      }
      
      const response = await axios.put(
        endpoint,
        payload,
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );

      if (response.status === 200) {
        // Remove the booking from the list if it was accepted or rejected
        setBookings(bookings.filter(booking => booking._id !== bookingId));
        alert(`Booking ${newStatus === 'confirmed' ? 'accepted' : 'cancelled'} successfully`);
      }
    } catch (error) {
      console.error('Error updating booking status:', error);
      alert('Failed to update booking status. Please try again.');
    }
  };

  if (isLoading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loader}></div>
        <p>Loading booking notifications...</p>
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
        <div className={styles.headerTitleSection}>
          <h1 className={styles.servicesTitle}>Booking Notifications</h1>
          <button 
            className={`${styles.refreshButton} ${refreshing ? styles.refreshing : ''}`}
            onClick={handleRefresh}
            disabled={refreshing || isLoading}
          >
            <FaSync className={refreshing ? styles.spinning : ''} /> {refreshing ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>
        <p className={styles.servicesSubtitle}>Manage your pending service bookings</p>
      </div>
      
      {bookings.length === 0 ? (
        <div className={styles.noResults}>
          <h3>No pending bookings</h3>
          <p>You don't have any pending booking requests at the moment.</p>
        </div>
      ) : (
        <div className={styles.servicesGrid}>
          {bookings.map(booking => (
            <div key={booking._id} className={styles.serviceCard}>
              <div className={styles.serviceContent}>
                <h3 className={styles.serviceTitle}>{booking.service?.title || 'Booking'}</h3>
                <div className={styles.bookingDetails}>
                  <p>
                    <FaCalendarAlt className={styles.bookingIcon} />
                    <span className={styles.bookingLabel}>Date:</span> 
                    {new Date(booking.bookingDate).toLocaleDateString()}
                  </p>
                  <p>
                    <FaCalendarAlt className={styles.bookingIcon} />
                    <span className={styles.bookingLabel}>Time:</span> 
                    {booking.bookingTime}
                  </p>
                  <p>
                    <FaUser className={styles.bookingIcon} />
                    <span className={styles.bookingLabel}>Customer:</span> 
                    {booking.customer?.name || 'Customer'}
                  </p>
                  <p>
                    <FaInfoCircle className={styles.bookingIcon} />
                    <span className={styles.bookingLabel}>Status:</span> 
                    <span className={styles.statusPending}>Pending</span>
                  </p>
                  {booking.specialInstructions && (
                    <p>
                      <FaInfoCircle className={styles.bookingIcon} />
                      <span className={styles.bookingLabel}>Instructions:</span> 
                      {booking.specialInstructions}
                    </p>
                  )}
                </div>
                <div className={styles.notificationActions}>
                  <button 
                    className={styles.acceptButton}
                    onClick={() => handleUpdateStatus(booking._id, 'confirmed')}
                  >
                    <FaCheck /> Accept
                  </button>
                  <button 
                    className={styles.rejectButton}
                    onClick={() => handleUpdateStatus(booking._id, 'cancelled')}
                  >
                    <FaTimes /> Reject
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BookingNotifications;