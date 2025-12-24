import React from 'react';
import { FaStar, FaUser, FaCalendarAlt } from 'react-icons/fa';
import styles from './ReviewList.module.css';

const ReviewList = ({ reviews }) => {
  // Format date to readable format
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // If no reviews, show a message
  if (!reviews || reviews.length === 0) {
    return (
      <div className={styles.noReviews}>
        <p>No reviews yet. Be the first to review this service!</p>
      </div>
    );
  }

  return (
    <div className={styles.reviewsList}>
      {reviews.map((review, index) => (
        <div key={index} className={styles.reviewCard}>
          <div className={styles.reviewHeader}>
            <div className={styles.reviewerInfo}>
              <div className={styles.reviewerAvatar}>
                <FaUser />
              </div>
              <div>
                <h4>{review.user?.name || 'Anonymous'}</h4>
                <div className={styles.reviewDate}>
                  <FaCalendarAlt />
                  <span>{formatDate(review.date)}</span>
                </div>
              </div>
            </div>
            <div className={styles.reviewRating}>
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  color={i < review.rating ? "#ffc107" : "#e4e5e9"}
                  size={16}
                />
              ))}
              <span className={styles.ratingText}>{review.rating}/5</span>
            </div>
          </div>
          
          {review.text && (
            <div className={styles.reviewContent}>
              <p>{review.text}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ReviewList;