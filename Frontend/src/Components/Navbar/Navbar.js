import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from './Navbar.module.css';
import { FaBars, FaTimes, FaUser, FaTools, FaListAlt, FaCalendarAlt } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in and get role
    const accessToken = localStorage.getItem('accessToken');
    const role = localStorage.getItem('userRole');
    
    if (accessToken) {
      setIsLoggedIn(true);
      setUserRole(role || 'customer'); // Default to customer if role not found
    }
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  const handleLogout = async () => {
    try {
      await axios.post(
        'http://localhost:3001/api/auth/logout',
        {},
        {
          withCredentials: true,
        }
      );
      localStorage.removeItem('accessToken');
      localStorage.removeItem('userRole');
      setIsLoggedIn(false);
      setUserRole(null);
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <span className={styles.highlight}>Serv</span>Ease
        </Link>

        <div className={styles.menuIcon} onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

        <ul className={`${styles.navMenu} ${isOpen ? styles.active : ''}`}>
          <li className={styles.navItem}>
            <Link to="/" className={styles.navLink} onClick={() => setIsOpen(false)}>
              Home
            </Link>
          </li>
          {/* Conditional rendering based on user role */}
          {isLoggedIn && userRole === 'customer' && (
            <>
              <li className={styles.navItem}>
                <Link to="/services" className={styles.navLink} onClick={() => setIsOpen(false)}>
                  <FaListAlt className={styles.navIcon} />
                  Explore Services
                </Link>
              </li>
              <li className={styles.navItem}>
                <Link to="/my-bookings" className={styles.navLink} onClick={() => setIsOpen(false)}>
                  <FaCalendarAlt className={styles.navIcon} />
                  My Bookings
                </Link>
              </li>
            </>
          )}
          
          {isLoggedIn && userRole === 'service_provider' && (
            <>
              <li className={styles.navItem}>
                <Link to="/add-service" className={styles.navLink} onClick={() => setIsOpen(false)}>
                  <FaTools className={styles.navIcon} />
                  Add Service
                </Link>
              </li>
              <li className={styles.navItem}>
                <Link to="/my-services" className={styles.navLink} onClick={() => setIsOpen(false)}>
                  <FaListAlt className={styles.navIcon} />
                  My Services
                </Link>
              </li>
              <li className={styles.navItem}>
                <Link to="/booking-notifications" className={styles.navLink} onClick={() => setIsOpen(false)}>
                  <FaCalendarAlt className={styles.navIcon} />
                  Booking Requests
                </Link>
              </li>
            </>
          )}
          
          {/* Services link for non-logged in users */}
          {!isLoggedIn && (
            <li className={styles.navItem}>
              <Link to="/services" className={styles.navLink} onClick={() => setIsOpen(false)}>
                <FaListAlt className={styles.navIcon} />
                Services
              </Link>
            </li>
          )}
          <li className={styles.navItem}>
            <Link to="/about" className={styles.navLink} onClick={() => setIsOpen(false)}>
              About
            </Link>
          </li>
          <li className={styles.navItem}>
            <Link to="/contact" className={styles.navLink} onClick={() => setIsOpen(false)}>
              Contact
            </Link>
          </li>

          {isLoggedIn ? (
            <li className={styles.navItem}>
              <div className={styles.userMenu}>
                <button className={styles.userButton} onClick={toggleDropdown}>
                  <FaUser />
                </button>
                {showDropdown && (
                  <div className={styles.dropdown}>
                    <Link to="/userDetails" className={styles.dropdownItem} onClick={() => {
                      setShowDropdown(false);
                      setIsOpen(false);
                    }}>
                      Profile
                    </Link>
                    
                    {userRole === 'service_provider' && (
                      <Link to="/my-services" className={styles.dropdownItem} onClick={() => {
                        setShowDropdown(false);
                        setIsOpen(false);
                      }}>
                        My Services
                      </Link>
                    )}
                    {userRole === 'customer' && (
                      <Link to="/my-bookings" className={styles.dropdownItem} onClick={() => {
                        setShowDropdown(false);
                        setIsOpen(false);
                      }}>
                        My Bookings
                      </Link>
                    )}
                    <button className={styles.dropdownItem} onClick={handleLogout}>
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </li>
          ) : (
            <>
              <li className={styles.navItem}>
                <Link to="/login" className={styles.navLink} onClick={() => setIsOpen(false)}>
                  Login
                </Link>
              </li>
              <li className={styles.navItem}>
                <Link to="/register" className={`${styles.navLink} ${styles.btnRegister}`} onClick={() => setIsOpen(false)}>
                  Register
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;