import React, { useState } from 'react';
import axios from 'axios';
import styles from './AddService.module.css';
import { FaUpload, FaSpinner } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const AddService = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    price: '',
    duration: '',
    location: '',
    image: null,
    availability: []
  });

  const categories = [
    { id: 'home_maintenance', name: 'Home Maintenance' },
    { id: 'cleaning', name: 'Cleaning' },
    { id: 'electronics_repair', name: 'Electronics Repair' },
    { id: 'tutoring', name: 'Tutoring' },
    { id: 'beauty', name: 'Beauty & Wellness' },
    { id: 'other', name: 'Other' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Convert the file to a data URL for preview and storage
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          image: reader.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Function to make API request with token
  const makeServiceRequest = async (token, serviceData) => {
    return await axios.post(
      'http://localhost:3001/api/services',
      serviceData,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess(false);

    try {
      // Get the token from localStorage
      let token = localStorage.getItem('accessToken');
      console.log('Token from localStorage:', token ? 'Present' : 'Missing');
      
      if (!token) {
        setError('You must be logged in to add a service');
        setIsLoading(false);
        return;
      }

      // Create service data object
      const serviceData = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        price: Number(formData.price),
        duration: formData.duration,
        location: formData.location,
        image: formData.image || 'https://via.placeholder.com/300'
      };
      
      console.log('Service data being sent:', serviceData);

      try {
        // Make the API request
        const response = await makeServiceRequest(token, serviceData);

        if (response.status === 201) {
          setSuccess(true);
          // Reset the form
          setFormData({
            title: '',
            description: '',
            category: '',
            price: '',
            duration: '',
            location: '',
            image: null,
            availability: []
          });
          
          // Redirect to my-services page after a delay since this is for service providers
          setTimeout(() => {
            navigate('/my-services');
          }, 2000);
        }
      } catch (error) {
        // If token expired, try to refresh it
        if (error.response && (error.response.status === 401 || error.response.status === 403)) {
          try {
            console.log('Access Token Expired, attempting to refresh');
            const refreshRes = await axios.get(
              'http://localhost:3001/api/auth/refresh',
              {
                withCredentials: true,
              }
            );
            const newAccessToken = refreshRes.data.accessToken;
            localStorage.setItem('accessToken', newAccessToken);
            
            // Retry the request with the new token
            const retryResponse = await makeServiceRequest(newAccessToken, serviceData);
            
            if (retryResponse.status === 201) {
              setSuccess(true);
              // Reset the form
              setFormData({
                title: '',
                description: '',
                category: '',
                price: '',
                duration: '',
                location: '',
                image: null,
                availability: []
              });
              
              // Redirect to my-services page after a delay
              setTimeout(() => {
                navigate('/my-services');
              }, 2000);
            }
          } catch (refreshError) {
            console.log('Refresh token expired');
            localStorage.clear();
            setError('Your session has expired. Please login again.');
            setTimeout(() => {
              navigate('/login');
            }, 2000);
          }
        } else {
          throw error; // Re-throw if it's not a token issue
        }
      }
    } catch (err) {
      console.error('Error adding service:', err);
      setError(err.response?.data?.message || 'Failed to add service. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.addServiceContainer}>
      <div className={styles.addServiceHeader}>
        <h1 className={styles.addServiceTitle}>Add a New Service</h1>
        <p className={styles.addServiceSubtitle}>Share your expertise with potential customers</p>
      </div>

      {success && (
        <div className={styles.successMessage}>
          <p>Service added successfully! Redirecting to My Services page...</p>
        </div>
      )}

      {error && (
        <div className={styles.errorMessage}>
          <p>{error}</p>
        </div>
      )}

      <form className={styles.addServiceForm} onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label htmlFor="title">Service Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., Professional House Cleaning"
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe your service in detail..."
            rows="4"
            required
          ></textarea>
        </div>

        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="" disabled>Select a category</option>
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="price">Price (₹)</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="e.g., 500"
              min="0"
              required
            />
          </div>
        </div>

        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label htmlFor="duration">Duration (hours)</label>
            <input
              type="number"
              id="duration"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              placeholder="e.g., 2"
              min="0.5"
              step="0.5"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="location">Location</label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g., Delhi, Mumbai, Remote"
              required
            />
          </div>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="image">Service Image</label>
          <div className={styles.imageUpload}>
            <input
              type="file"
              id="image"
              name="image"
              onChange={handleImageChange}
              accept="image/*"
              className={styles.fileInput}
            />
            <label htmlFor="image" className={styles.uploadButton}>
              <FaUpload className={styles.uploadIcon} />
              {formData.image ? formData.image.name : 'Choose an image'}
            </label>
          </div>
        </div>

        <button 
          type="submit" 
          className={styles.submitButton}
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <FaSpinner className={styles.spinner} />
              Adding Service...
            </>
          ) : 'Add Service'}
        </button>
      </form>
    </div>
  );
};

export default AddService;