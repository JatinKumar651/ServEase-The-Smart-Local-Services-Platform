import React, { useEffect, useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from './ServiceDetails.module.css';
import { FaStar, FaMapMarkerAlt, FaClock, FaUser, FaPhone, FaEnvelope, FaCalendarAlt } from 'react-icons/fa';
import ReviewForm from './ReviewForm';

const BookingDetails = () => {
  const { id } = useParams(); // booking id
  const location = useLocation();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(location.state || null);
  const [service, setService] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [canReview, setCanReview] = useState(false);

  useEffect(() => {
    const init = async () => {
      try {
        const token = localStorage.getItem('accessToken');
        const userRole = localStorage.getItem('userRole');
        const userId = localStorage.getItem('userId');

        if (!token) {
          setError('You must be logged in to view booking details');
          setTimeout(() => navigate('/login'), 1500);
          return;
        }

        // Prefer booking from router state, else fetch and find by id
        let currentBooking = booking;
        if (!currentBooking) {
          const res = await axios.get('http://localhost:3001/api/bookings/customer/me', {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          currentBooking = res.data.find(b => b._id === id) || null;
          setBooking(currentBooking);
        }

        if (!currentBooking) {
          setError('Booking not found');
          return;
        }

        // Fetch service details for reviews/rating only when needed
        const { data: serviceData } = await axios.get(
          `http://localhost:3001/api/services/${currentBooking.service._id}`
        );
        setService(serviceData);

        // Determine review eligibility: booking must be confirmed and user must not have reviewed
        if (userRole === 'customer') {
          const hasReviewed = Array.isArray(serviceData.reviews) && serviceData.reviews.some(
            r => r.user && (r.user._id === userId)
          );
          setCanReview(currentBooking.status === 'confirmed' && !hasReviewed);
        }
      } catch (err) {
        console.error('Error loading booking details:', err);
        setError(err.response?.data?.message || 'Failed to load booking details');
      } finally {
        setIsLoading(false);
      }
    };

    init();
  }, [id, booking, navigate]);

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <FaStar key={i} className={i <= rating ? styles.starFilled : styles.starEmpty} />
      );
    }
    return stars;
  };

  if (isLoading) {
    return (
      <div className={styles.serviceDetailsContainer}>
        <div className={styles.serviceSection}>
          <p>Loading booking details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.serviceDetailsContainer}>
        <div className={styles.serviceSection}>
          <p style={{ color: 'var(--color-error)' }}>{error}</p>
        </div>
      </div>
    );
  }

  if (!booking || !service) {
    return null;
  }

  return (
    <div className={styles.serviceDetailsContainer}>
      <div className={styles.serviceDetailsHeader}>
        <button onClick={() => navigate(-1)} className={styles.backButton}>
          ← Back to My Bookings
        </button>
        <h1 className={styles.serviceTitle}>{service.title}</h1>
      </div>

      <div className={styles.serviceDetailsContent}>
        <div className={styles.serviceImageContainer}>
          {service.image ? (
            <img src={service.image} alt={service.title} className={styles.serviceImage} />
          ) : (
            <div className={styles.servicePlaceholder}>
              <span>{service.title?.charAt(0)}</span>
            </div>
          )}
          <div className={styles.serviceRating}>
            {renderStars(service.rating || 0)}
            <span>({service.reviews?.length || 0} reviews)</span>
          </div>
          {/* Latest reviews snippet */}
          <div style={{ marginTop: '1rem' }}>
            <div className={styles.sectionTitle}>
              <span style={{ fontSize: '1rem' }}>Latest Reviews</span>
            </div>
            <div>
              {Array.isArray(service.reviews) && service.reviews.length > 0 ? (
                service.reviews
                  .slice()
                  .sort((a, b) => new Date(b.date) - new Date(a.date))
                  .slice(0, 3)
                  .map((r, idx) => (
                    <div key={`${r._id || idx}`} className={styles.detailItem} style={{ alignItems: 'flex-start' }}>
                      <div style={{ display: 'flex', gap: '4px', marginTop: '4px' }}>
                        {renderStars(r.rating || 0)}
                      </div>
                      <div>
                        <p style={{ fontWeight: 600 }}>
                          {(r.user && r.user.name) ? r.user.name : 'Customer'} · {r.date ? new Date(r.date).toLocaleDateString() : ''}
                        </p>
                        {r.text && (
                          <p className={styles.serviceDescription}>
                            {r.text.length > 120 ? `${r.text.slice(0, 120)}…` : r.text}
                          </p>
                        )}
                      </div>
                    </div>
                  ))
              ) : (
                <p className={styles.serviceDescription}>No reviews yet.</p>
              )}
            </div>
          </div>
        </div>

        <div className={styles.serviceInfo}>
          <div className={styles.serviceSection}>
            <div className={styles.sectionTitle}>
              <span>Booking Details</span>
            </div>
            <div className={styles.serviceDetailsGrid}>
              <div className={styles.detailItem}>
                <FaCalendarAlt className={styles.detailIcon} />
                <div>
                  <h3>Date</h3>
                  <p>{new Date(booking.bookingDate).toLocaleDateString()}</p>
                </div>
              </div>
              <div className={styles.detailItem}>
                <FaClock className={styles.detailIcon} />
                <div>
                  <h3>Time</h3>
                  <p>{booking.bookingTime}</p>
                </div>
              </div>
              <div className={styles.detailItem}>
                <div className={styles.priceTag}>
                  <span className={styles.currency}>₹</span>
                  <span>{booking.totalAmount || service.price}</span>
                </div>
                <div>
                  <h3>Status</h3>
                  <p style={{ fontWeight: 600, textTransform: 'capitalize' }}>{booking.status}</p>
                </div>
              </div>
            </div>
            {booking.specialInstructions && (
              <div style={{ marginTop: '1rem' }}>
                <h3 className={styles.sectionTitle}>Special Instructions</h3>
                <p className={styles.serviceDescription}>{booking.specialInstructions}</p>
              </div>
            )}
          </div>

          <div className={styles.serviceSection}>
            <div className={styles.sectionTitle}>
              <span>Service Provider</span>
            </div>
            <div className={styles.providerInfo}>
              <div className={styles.providerAvatar}>
                <FaUser />
              </div>
              <div className={styles.providerDetails}>
                <h3>{booking.provider?.name}</h3>
                <div className={styles.providerContact}>
                  <div>
                    <FaEnvelope />
                    <span>{booking.provider?.email}</span>
                  </div>
                  {booking.provider?.mobile && (
                    <div>
                      <FaPhone />
                      <span>{booking.provider?.mobile}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className={styles.serviceSection}>
            <div className={styles.sectionTitle}>
              <span>Service Details</span>
            </div>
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
                  <p>{service.duration}</p>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.serviceSection}>
            <div className={styles.sectionTitle}>
              <span>Reviews</span>
            </div>
            {localStorage.getItem('accessToken') && localStorage.getItem('userRole') === 'customer' && canReview && (
              <ReviewForm
                serviceId={service._id}
                onReviewAdded={(updatedService) => setService(updatedService)}
              />
            )}
            {localStorage.getItem('accessToken') && localStorage.getItem('userRole') === 'customer' && !canReview && (
              <p className={styles.serviceDescription}>
                Your booking must be confirmed to leave a review.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingDetails;