import { useForm } from 'react-hook-form';
import styles from './Auth.module.css';
import { Link, useNavigate } from 'react-router-dom'; // import useNavigate
import axios from 'axios';
import { FaUser, FaTools } from 'react-icons/fa';

const Register = () => {
  const navigate = useNavigate(); // initialize navigate

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: 'onChange',
    reValidateMode: 'onChange',
  });

  const onSubmit = async (data) => {
    try {
      console.log('Registration form submitted', data);

      const response = await axios.post(
        'http://localhost:3001/api/auth/register',
        data
      );

      if (response.status === 201) {
        // alert('Registration successful!');
        navigate('/login'); // <-- redirect to login page
      }
    } catch (error) {
      console.error('Registration error:', error);

      if (error.response) {
        alert(error.response.data.message || 'Registration failed');
      } else {
        alert('An unexpected error occurred. Please try again.');
      }
    }
  };
  
  // Animation delay for form elements
  const getAnimationDelay = (index) => {
    return { animationDelay: `${0.1 * index}s` };
  };

  return (
    <div className={styles.authContainer}>
      <form className={styles.authForm} onSubmit={handleSubmit(onSubmit)}>
        <h2 className={styles.authTitle}>Create an account</h2>
        
        {/* Role Selection */}
        <div className={styles.inputGroup} style={getAnimationDelay(0)}>
          <label className={styles.label}>I want to</label>
          <div className={styles.roleSelection}>
            <div className={styles.roleOption}>
              <input
                type="radio"
                id="customer"
                value="customer"
                className={styles.roleInput}
                {...register('role', { required: 'Please select a role' })}
                defaultChecked
              />
              <label htmlFor="customer" className={styles.roleLabel}>
                <FaUser className={styles.roleIcon} />
                <span>Find Services</span>
              </label>
            </div>
            
            <div className={styles.roleOption}>
              <input
                type="radio"
                id="service_provider"
                value="service_provider"
                className={styles.roleInput}
                {...register('role', { required: 'Please select a role' })}
              />
              <label htmlFor="service_provider" className={styles.roleLabel}>
                <FaTools className={styles.roleIcon} />
                <span>Provide Services</span>
              </label>
            </div>
          </div>
          {errors.role && <div className={styles.error}>{errors.role.message}</div>}
        </div>

        {/* Name */}
        <div className={styles.inputGroup} style={getAnimationDelay(1)}>
          <label htmlFor="name" className={styles.label}>Full Name</label>
          <input
            id="name"
            type="text"
            className={styles.input}
            {...register('name', {
              required: 'Name is required',
              minLength: { value: 3, message: 'Name must be at least 3 characters' },
            })}
          />
          {errors.name && <div className={styles.error}>{errors.name.message}</div>}
        </div>

        {/* Email */}
        <div className={styles.inputGroup} style={getAnimationDelay(2)}>
          <label htmlFor="email" className={styles.label}>Email</label>
          <input
            id="email"
            type="email"
            className={styles.input}
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email address' },
            })}
          />
          {errors.email && <div className={styles.error}>{errors.email.message}</div>}
        </div>

        {/* Mobile */}
        <div className={styles.inputGroup} style={getAnimationDelay(3)}>
          <label htmlFor="mobile" className={styles.label}>Mobile Number</label>
          <input
            id="mobile"
            type="text"
            className={styles.input}
            {...register('mobile', {
              required: 'Mobile number is required',
              pattern: { value: /^[0-9]{10}$/, message: 'Mobile number must be 10 digits' },
            })}
          />
          {errors.mobile && <div className={styles.error}>{errors.mobile.message}</div>}
        </div>

        {/* Password */}
        <div className={styles.inputGroup} style={getAnimationDelay(4)}>
          <label htmlFor="password" className={styles.label}>Password</label>
          <input
            id="password"
            type="password"
            className={styles.input}
            {...register('password', {
              required: 'Password is required',
              minLength: { value: 6, message: 'Password must be at least 6 characters' },
            })}
          />
          {errors.password && <div className={styles.error}>{errors.password.message}</div>}
        </div>

        <button type="submit" className={styles.submitButton}>
          Register
        </button>

        <p className={styles.toggleText}>
          Already have an account?{' '}
          <Link to="/login" className={styles.toggleLink}>Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
