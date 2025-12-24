import React from 'react';
import styles from './Home.module.css';
import { Link } from 'react-router-dom';
import { FaTools, FaUserTie, FaShieldAlt, FaStar } from 'react-icons/fa';
import HomeImg from '../../assets/Home.jpg';

const Home = () => {
  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <h1 className={`${styles.heroTitle} slide-in-left`}>
              Your One-Stop Solution for <span className={styles.highlight}>Professional Services</span>
            </h1>
            <p className={`${styles.heroText} slide-in-right`}>
              Connect with top-rated service providers for all your needs. From home repairs to professional consultations, we've got you covered.
            </p>
            <div className={`${styles.heroCta} fade-in`}>
              <Link to="/services" className={`${styles.btnPrimary} pulse`}>
                Explore Services
              </Link>
              <Link to="/register" className={styles.btnSecondary}>
                Become a Provider
              </Link>
            </div>
          </div>
          <div className={`${styles.heroImage} fade-in`}>
            <img src={HomeImg} alt="ServEase Professional Services" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <div className={styles.container}>
          <h2 className={`${styles.sectionTitle} text-center`}>Why Choose ServEase?</h2>
          <div className={styles.featureGrid}>
            <div className={`${styles.featureCard} card pulse`}>
              <div className={styles.featureIcon}>
                <FaTools />
              </div>
              <h3>Quality Service</h3>
              <p>All our service providers are vetted professionals with proven track records.</p>
            </div>
            <div className={`${styles.featureCard} card pulse`}>
              <div className={styles.featureIcon}>
                <FaUserTie />
              </div>
              <h3>Expert Professionals</h3>
              <p>Connect with skilled experts who excel in their respective fields.</p>
            </div>
            <div className={`${styles.featureCard} card pulse`}>
              <div className={styles.featureIcon}>
                <FaShieldAlt />
              </div>
              <h3>Secure Booking</h3>
              <p>Your transactions and personal information are always protected.</p>
            </div>
            <div className={`${styles.featureCard} card pulse`}>
              <div className={styles.featureIcon}>
                <FaStar />
              </div>
              <h3>Satisfaction Guaranteed</h3>
              <p>We ensure quality service or your money back, no questions asked.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Services Section */}
      <section className={styles.services}>
        <div className={styles.container}>
          <h2 className={`${styles.sectionTitle} text-center`}>Popular Services</h2>
          <div className={styles.serviceGrid}>
            <div className={`${styles.serviceCard} slide-in-left`}>
              <div className={styles.serviceImage}>
                <img src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" alt="Home Cleaning" />
              </div>
              <div className={styles.serviceContent}>
                <h3>Home Cleaning</h3>
                <p>Professional cleaning services for your home or office.</p>
                <Link to="/services/cleaning" className={styles.serviceLink}></Link>
              </div>
            </div>
            <div className={`${styles.serviceCard} fade-in`}>
              <div className={styles.serviceImage}>
                <img src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" alt="Electrical Repairs" />
              </div>
              <div className={styles.serviceContent}>
                <h3>Electrical Repairs</h3>
                <p>Certified electricians for all your electrical needs.</p>
                <Link to="/services/electrical" className={styles.serviceLink}></Link>
              </div>
            </div>
            <div className={`${styles.serviceCard} slide-in-right`}>
              <div className={styles.serviceImage}>
                <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" alt="Personal Training" />
              </div>
              <div className={styles.serviceContent}>
                <h3>Personal Training</h3>
                <p>Customized fitness programs with certified trainers.</p>
                <Link to="/services/fitness" className={styles.serviceLink}></Link>
              </div>
            </div>
          </div>
          <div className={`${styles.servicesAction} text-center fade-in`}>
            <Link to="/services" className={styles.btnPrimary}>View All Services</Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className={styles.testimonials}>
        <div className={styles.container}>
          <h2 className={`${styles.sectionTitle} text-center`}>What Our Customers Say</h2>
          <div className={styles.testimonialGrid}>
            <div className={`${styles.testimonialCard} card fade-in`}>
              <div className={styles.testimonialContent}>
                <p>"ServEase connected me with an amazing plumber who fixed my issues in no time. Highly recommended!"</p>
              </div>
              <div className={styles.testimonialAuthor}>
                <div className={styles.testimonialAvatar}>
                  <img src="https://randomuser.me/api/portraits/women/43.jpg" alt="Sarah Johnson" />
                </div>
                <div>
                  <h4>Sarah Johnson</h4>
                  <p>Homeowner</p>
                </div>
              </div>
            </div>
            <div className={`${styles.testimonialCard} card fade-in`}>
              <div className={styles.testimonialContent}>
                <p>"As a service provider, ServEase has helped me grow my business and connect with new clients consistently."</p>
              </div>
              <div className={styles.testimonialAuthor}>
                <div className={styles.testimonialAvatar}>
                  <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Michael Rodriguez" />
                </div>
                <div>
                  <h4>Michael Rodriguez</h4>
                  <p>Electrician</p>
                </div>
              </div>
            </div>
            <div className={`${styles.testimonialCard} card fade-in`}>
              <div className={styles.testimonialContent}>
                <p>"The quality of service providers on this platform is exceptional. I've never been disappointed!"</p>
              </div>
              <div className={styles.testimonialAuthor}>
                <div className={styles.testimonialAvatar}>
                  <img src="https://randomuser.me/api/portraits/women/65.jpg" alt="Emily Chen" />
                </div>
                <div>
                  <h4>Emily Chen</h4>
                  <p>Regular Customer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.container}>
          <div className={styles.ctaContent}>
            <h2 className="fade-in">Ready to Get Started?</h2>
            <p className="fade-in">Join thousands of satisfied customers who trust ServEase for their service needs.</p>
            <div className={`${styles.ctaButtons} fade-in`}>
              <Link to="/register" className={`${styles.btnPrimary} pulse`}>Sign Up Now</Link>
              <Link to="/contact" className={styles.btnSecondary}>Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;