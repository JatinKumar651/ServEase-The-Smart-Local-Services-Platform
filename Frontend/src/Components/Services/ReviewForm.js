import React, { useState } from 'react';
import axios from 'axios';
import { FaStar } from 'react-icons/fa';
import styles from './ReviewForm.module.css';

const ReviewForm = ({ serviceId, onReviewAdded }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (rating === 0) {
      setError('Please select a rating');
      return;
    }
    
    setError('');
    setIsSubmitting(true);
    
    try {
      const token = localStorage.getItem('accessToken');
      if (!token) {
        setError('You must be logged in to leave a review');
        setIsSubmitting(false);
        return;
      }
      
      console.log('Submitting review:', { serviceId, rating, text: reviewText });
      
      const response = await axios.post(
        `http://localhost:3001/api/services/${serviceId}/reviews`,
        { rating, text: reviewText },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      if (response.status === 201) {
        setSuccess('Your review has been submitted successfully!');
        setRating(0);
        setReviewText('');
        setHover(0);
        
        // Call the callback to update parent component
        if (onReviewAdded) {
          onReviewAdded(response.data.service);
        }
        
        // Clear success message after 3 seconds
        setTimeout(() => {
          setSuccess('');
        }, 3000);
      }
    } catch (error) {
      console.error('Review submission error:', error);
      setError(error.response?.data?.message || 'Failed to submit review. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.reviewFormContainer}>
      <h3 className={styles.formTitle}>Leave a Review</h3>
      
      {error && (
        <div className={styles.errorMessage}>
          <p>{error}</p>
        </div>
      )}
      
      {success && (
        <div className={styles.successMessage}>
          <p>{success}</p>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className={styles.reviewForm}>
        <div className={styles.ratingContainer}>
          <p>Your Rating: <span style={{ color: '#ffc107', fontWeight: 'bold' }}>{rating > 0 ? `${rating} star${rating > 1 ? 's' : ''}` : 'Select a rating'}</span></p>
          <div className={styles.starRating}>
            {[...Array(5)].map((_, index) => {
              const ratingValue = index + 1;
              
              return (
                <label key={index} style={{ cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="rating"
                    value={ratingValue}
                    onClick={() => setRating(ratingValue)}
                    className={styles.radioInput}
                  />
                  <FaStar
                    className={styles.star}
                    color={ratingValue <= (hover || rating) ? "#ffc107" : "#e4e5e9"}
                    size={30}
                    onMouseEnter={() => setHover(ratingValue)}
                    onMouseLeave={() => setHover(0)}
                  />
                </label>
              );
            })}
          </div>
        </div>
        
        <div className={styles.formGroup}>
          <label htmlFor="reviewText">Your Review:</label>
          <textarea
            id="reviewText"
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            placeholder="Share your experience with this service..."
            className={styles.textArea}
            rows={4}
            style={{ border: '2px solid #e2e8f0', padding: '10px' }}
          />
        </div>
        
        <button
          type="submit"
          className={styles.submitButton}
          disabled={isSubmitting}
          style={{ marginTop: '10px', fontWeight: 'bold' }}
        >
          {isSubmitting ? 'Submitting...' : 'Submit Review'}
        </button>
      </form>
    </div>
  );
};

export default ReviewForm;