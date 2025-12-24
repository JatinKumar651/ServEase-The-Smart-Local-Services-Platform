import React, { useState, useEffect } from 'react';
import styles from './AIFloatingButton.module.css';
import { FaRobot, FaTimes } from 'react-icons/fa';
import AIChat from './AIChat';

const AIFloatingButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [userRole, setUserRole] = useState('customer');

  // Get user role from localStorage when component mounts
  useEffect(() => {
    const storedRole = localStorage.getItem('userRole');
    if (storedRole) {
      setUserRole(storedRole);
    }
  }, []);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <button 
        className={`${styles.floatingButton} ${isOpen ? styles.active : ''}`} 
        onClick={toggleChat}
        aria-label="Chat with AI Assistant"
      >
        {isOpen ? <FaTimes /> : <FaRobot />}
      </button>
      <AIChat isOpen={isOpen} onClose={() => setIsOpen(false)} userRole={userRole} />
    </>
  );
};

export default AIFloatingButton;