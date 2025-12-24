import React, { useState } from 'react';
import styles from './Contact.module.css';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    error: false,
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Form validation
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus({
        submitted: true,
        error: true,
        message: 'Please fill in all required fields.'
      });
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormStatus({
        submitted: true,
        error: true,
        message: 'Please enter a valid email address.'
      });
      return;
    }

    // In a real application, you would send the form data to a server here
    // For now, we'll just simulate a successful submission
    setFormStatus({
      submitted: true,
      error: false,
      message: 'Thank you for your message! We will get back to you soon.'
    });

    // Reset form after successful submission
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className={styles.contact}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <h1 className={`${styles.heroTitle} slide-in-left`}>Contact Us</h1>
          <p className={`${styles.heroText} slide-in-right`}>
            We'd love to hear from you. Get in touch with our team.
          </p>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className={styles.contactInfo}>
        <div className={styles.container}>
          <div className={styles.infoGrid}>
            <div className={`${styles.infoCard} card fade-in`}>
              <div className={styles.infoIcon}>
                <FaMapMarkerAlt />
              </div>
              <h3>Our Location</h3>
              <p>123 ServEase Street</p>
              <p>Tech Park, Digital City</p>
              <p>Innovation State, 12345</p>
            </div>
            <div className={`${styles.infoCard} card fade-in`}>
              <div className={styles.infoIcon}>
                <FaPhone />
              </div>
              <h3>Phone Number</h3>
              <p>Customer Support: (+91) 7988772142</p>
              <p>Business Inquiries:(+91) 83073 83228</p>
            </div>
            <div className={`${styles.infoCard} card fade-in`}>
              <div className={styles.infoIcon}>
                <FaEnvelope />
              </div>
              <h3>Email Address</h3>
              <p>Jatintaak3106@gmail.com</p>
              <p>Gurkiratsinghnovember106@gmail.com</p>
            </div>
            <div className={`${styles.infoCard} card fade-in`}>
              <div className={styles.infoIcon}>
                <FaClock />
              </div>
              <h3>Working Hours</h3>
              <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p>Saturday: 10:00 AM - 4:00 PM</p>
              <p>Sunday: Closed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className={styles.contactForm}>
        <div className={styles.container}>
          <div className={styles.formWrapper}>
            <div className={`${styles.formContent} slide-in-left`}>
              <h2 className={styles.sectionTitle}>Send Us a Message</h2>
              <p className={styles.formText}>
                Have questions or feedback? Fill out the form below and our team will get back to you as soon as possible.
              </p>

              {formStatus.submitted && (
                <div className={`${styles.formMessage} ${formStatus.error ? styles.error : styles.success}`}>
                  {formStatus.message}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                  <label htmlFor="name">Your Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email">Your Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is this regarding?"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message">Your Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Type your message here..."
                    rows="5"
                  ></textarea>
                </div>

                <button type="submit" className={`${styles.submitButton} pulse`}>
                  Send Message
                </button>
              </form>
            </div>

            <div className={`${styles.mapContainer} slide-in-right`}>
              <div className={styles.map}>
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.215573814498!2d-73.98784492426367!3d40.75850084265802!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1710956400000!5m2!1sen!2sus" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="ServEase Location"
                  className={styles.mapIframe}
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className={styles.faq}>
        <div className={styles.container}>
          <h2 className={`${styles.sectionTitle} text-center`}>Frequently Asked Questions</h2>
          <div className={styles.faqGrid}>
            <div className={`${styles.faqCard} card fade-in`}>
              <h3>How do I book a service?</h3>
              <p>You can book a service by creating an account, browsing our service categories, and selecting a service provider. Follow the booking process to schedule your appointment.</p>
            </div>
            <div className={`${styles.faqCard} card fade-in`}>
              <h3>What if I'm not satisfied with the service?</h3>
              <p>We have a satisfaction guarantee. If you're not happy with the service provided, please contact our customer support within 48 hours, and we'll work to resolve the issue.</p>
            </div>
            <div className={`${styles.faqCard} card fade-in`}>
              <h3>How do I become a service provider?</h3>
              <p>To become a service provider, register an account, complete your profile with relevant skills and experience, and submit the required documentation for verification.</p>
            </div>
            <div className={`${styles.faqCard} card fade-in`}>
              <h3>What payment methods do you accept?</h3>
              <p>We accept all major credit cards, PayPal, and bank transfers. Payment is processed securely through our platform.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;