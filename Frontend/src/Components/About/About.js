import React from 'react';
import styles from './About.module.css';
import { FaUsers, FaHandshake, FaLightbulb, FaChartLine } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import JaaniImg from '../../assets/Jaani.jpg';
import JashImg from '../../assets/Jash.jpg';
import GuriImg from '../../assets/Guri.jpg';
import AboutImg from '../../assets/About.jpg';
const About = () => {
  return (
    <div className={styles.about}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <h1 className={`${styles.heroTitle} slide-in-left`}>About ServEase</h1>
          <p className={`${styles.heroText} slide-in-right`}>
            Connecting quality service providers with customers since 2024
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className={styles.story}>
        <div className={styles.container}>
          <div className={styles.storyContent}>
            <div className={`${styles.storyText} slide-in-left`}>
              <h2 className={styles.sectionTitle}>Services Made Simple, Trust Made Strong.</h2>
              <p>
                ServEase was founded with a clear vision: to make service access simple for customers while helping professionals grow their businesses. From everyday household needs to specialized expertise, our platform connects people with trusted providers in just a few clicks.
              </p>
              <p>
                For customers, ServEase offers a safe and seamless way to find and book reliable services. For providers, it’s a space to showcase skills, manage bookings, and build lasting reputations. Together, we’re shaping a marketplace where quality and trust come first.
              </p>
              <p>
                Today, ServEase is more than a marketplace — it’s a growing community where people find solutions quickly, and service providers build lasting reputations.
              </p>
            </div>
            <div className={`${styles.storyImage} fade-in`}>
              <img src={AboutImg} alt="ServEase Team" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className={styles.values}>
        <div className={styles.container}>
          <h2 className={`${styles.sectionTitle} text-center`}>Our Core Values</h2>
          <div className={styles.valueGrid}>
            <div className={`${styles.valueCard} card pulse`}>
              <div className={styles.valueIcon}>
                <FaUsers />
              </div>
              <h3>Customer First</h3>
              <p>We prioritize customer satisfaction in everything we do, ensuring a seamless experience from start to finish.</p>
            </div>
            <div className={`${styles.valueCard} card pulse`}>
              <div className={styles.valueIcon}>
                <FaHandshake />
              </div>
              <h3>Trust & Reliability</h3>
              <p>We build trust through transparency, consistency, and delivering on our promises every time.</p>
            </div>
            <div className={`${styles.valueCard} card pulse`}>
              <div className={styles.valueIcon}>
                <FaLightbulb />
              </div>
              <h3>Innovation</h3>
              <p>We continuously improve our platform to provide the best possible experience for both customers and service providers.</p>
            </div>
            <div className={`${styles.valueCard} card pulse`}>
              <div className={styles.valueIcon}>
                <FaChartLine />
              </div>
              <h3>Growth</h3>
              <p>We help service providers grow their businesses while expanding our reach to serve more communities.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className={styles.team}>
        <div className={styles.container}>
          <h2 className={`${styles.sectionTitle} text-center`}>Meet Our Leadership Team</h2>
          <div className={styles.teamGrid}>
            <div className={`${styles.teamCard} fade-in`}>
              <div className={styles.teamImage}>
                <img src={JaaniImg} alt="Jaani" />
              </div>
              <h3>Jaani</h3>
              <p>Founder & CEO</p>
              <p className={styles.teamBio}>Visionary behind ServEase, driving the mission to simplify access to trusted services.</p>
            </div>
            <div className={`${styles.teamCard} fade-in`}>
              <div className={styles.teamImage}>
                <img src={JashImg} alt="Jash" />
              </div>
              <h3>Jash</h3>
              <p>Head of Operations</p>
              <p className={styles.teamBio}>Oversees daily operations and ensures seamless service delivery across all categories.</p>
            </div>
            <div className={`${styles.teamCard} fade-in`}>
              <div className={styles.teamImage}>
                <img src={GuriImg} alt="Guri" />
              </div>
              <h3>Guri</h3>
              <p>Chief Technology Officer</p>
              <p className={styles.teamBio}>Leads the technology and product development teams at ServEase.</p>
            </div>
            {/* <div className={`${styles.teamCard} fade-in`}>
              <div className={styles.teamImage}>
                <img src="https://randomuser.me/api/portraits/women/65.jpg" alt="Maria Rodriguez" />
              </div>
              <h3>Maria Rodriguez</h3>
              <p>Head of Customer Experience</p>
              <p className={styles.teamBio}>Maria ensures that every customer has an exceptional experience with ServEase.</p>
            </div> */}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={styles.stats}>
        <div className={styles.container}>
          <div className={styles.statsGrid}>
            <div className={`${styles.statCard} pulse`}>
              <h3>10,000+</h3>
              <p>Happy Customers</p>
            </div>
            <div className={`${styles.statCard} pulse`}>
              <h3>5,000+</h3>
              <p>Service Providers</p>
            </div>
            <div className={`${styles.statCard} pulse`}>
              <h3>50+</h3>
              <p>Service Categories</p>
            </div>
            <div className={`${styles.statCard} pulse`}>
              <h3>100+</h3>
              <p>Cities Covered</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.container}>
          <div className={styles.ctaContent}>
            <h2 className="fade-in">Join the ServEase Community</h2>
            <p className="fade-in">Whether you're looking for services or want to offer your expertise, we're here to help you succeed.</p>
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

export default About;