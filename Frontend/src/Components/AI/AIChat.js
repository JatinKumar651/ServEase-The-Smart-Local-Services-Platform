import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import styles from './AIChat.module.css';
import { FaRobot, FaTimes, FaPaperPlane, FaSpinner } from 'react-icons/fa';

const AIChat = ({ isOpen, onClose, userRole }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Add initial welcome message when chat is opened
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          text: `Hello! I'm ServEase AI assistant. How can I help you today?`,
          sender: 'ai'
        }
      ]);
    }
  }, [isOpen, messages.length]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message to chat
    const userMessage = { text: input, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Send request to backend
      const response = await axios.post('http://localhost:3001/api/ai/chat', {
        message: input,
        userRole: userRole || 'customer' // Default to customer if role not provided
      });

      // Add AI response to chat
      setMessages(prev => [...prev, { text: response.data.reply, sender: 'ai' }]);
    } catch (error) {
      console.error('Error getting AI response:', error);
      
      // Provide more specific error message based on the error type
      let errorMessage = 'Sorry, I encountered an error. Please try again later.';
      
      if (error.response) {
        // The request was made and the server responded with a status code
        // that falls out of the range of 2xx
        if (error.response.status === 500 && error.response.data && error.response.data.error) {
          errorMessage = `AI Error: ${error.response.data.error}`;
        } else {
          errorMessage = `Server Error (${error.response.status}): Please try again later.`;
        }
      } else if (error.request) {
        // The request was made but no response was received
        errorMessage = 'Network Error: Could not connect to the AI service. Please check your connection.';
      }
      
      setMessages(prev => [...prev, { 
        text: errorMessage, 
        sender: 'ai',
        error: true
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.chatContainer}>
      <div className={styles.chatHeader}>
        <div className={styles.chatTitle}>
          <FaRobot className={styles.botIcon} />
          <span>ServEase Assistant</span>
        </div>
        <button className={styles.closeButton} onClick={onClose}>
          <FaTimes />
        </button>
      </div>
      
      <div className={styles.messagesContainer}>
        {messages.map((message, index) => (
          <div 
            key={index} 
            className={`${styles.message} ${message.sender === 'user' ? styles.userMessage : styles.aiMessage} ${message.error ? styles.errorMessage : ''}`}
          >
            {message.text}
          </div>
        ))}
        {isLoading && (
          <div className={`${styles.message} ${styles.aiMessage} ${styles.loadingMessage}`}>
            <FaSpinner className={styles.loadingIcon} />
            <span>Thinking...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      <form className={styles.inputContainer} onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me anything about ServEase..."
          className={styles.inputField}
          disabled={isLoading}
        />
        <button 
          type="submit" 
          className={styles.sendButton}
          disabled={isLoading || !input.trim()}
        >
          <FaPaperPlane />
        </button>
      </form>
    </div>
  );
};

export default AIChat;