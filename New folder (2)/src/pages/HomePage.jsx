import React, { useState } from 'react'
import { motion } from 'framer-motion'
import VoiceWaveAnimation from '../components/VoiceWaveAnimation'
import './HomePage.css'

export default function HomePage() {
  const [isListening, setIsListening] = useState(false)

  const handleMicrophoneClick = () => {
    setIsListening(!isListening)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  const floatingCards = [
    {
      id: 1,
      title: 'Speak in Urdu',
      description: 'Convert your legal queries to text with AI-powered Urdu voice recognition',
      icon: '🎤',
      delay: 0
    },
    {
      id: 2,
      title: 'Get Legal Insights',
      description: 'Receive accurate legal guidance in simple, understandable Urdu',
      icon: '⚖️',
      delay: 0.3
    },
    {
      id: 3,
      title: 'Connect with Lawyers',
      description: 'Direct access to professional legal experts via WhatsApp',
      icon: '👨‍⚖️',
      delay: 0.6
    },
    {
      id: 4,
      title: 'Legal Library',
      description: 'Explore comprehensive Pakistani legal categories and resources',
      icon: '📚',
      delay: 0.9
    }
  ]

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="hero-badge">
            <span>✨ AI-Powered Legal Assistant</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="hero-title">
            Your Voice,
            <span className="highlight"> Your Justice</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="hero-subtitle">
            Voice2Law brings legal literacy to Pakistan in Urdu. Ask your legal questions in your native language and get instant, professional guidance powered by advanced AI and connected to real lawyers.
          </motion.p>

          <motion.div variants={itemVariants} className="hero-cta">
            <motion.button
              className={`mic-button ${isListening ? 'listening' : ''}`}
              onClick={handleMicrophoneClick}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="mic-icon">🎤</span>
              <span className="mic-text">
                {isListening ? 'Listening...' : 'Speak Your Question'}
              </span>
            </motion.button>

            <motion.button
              className="secondary-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Learn More →
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-animation"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <VoiceWaveAnimation />
        </motion.div>
      </section>

      {/* Floating Cards Section */}
      <section className="features-section">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          How Voice2Law Works
        </motion.h2>

        <div className="cards-grid">
          {floatingCards.map((card, index) => (
            <motion.div
              key={card.id}
              className="feature-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: card.delay }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                boxShadow: '0 20px 40px rgba(16, 185, 129, 0.2)'
              }}
            >
              <div className="card-icon">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust Section */}
      <section className="trust-section">
        <motion.div
          className="trust-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Trusted Legal Solution</h2>
          <p>
            Voice2Law is designed with legal experts and powered by advanced AI to provide accurate, accessible legal information in Urdu. Supporting SDG 16 (Peace, Justice and Strong Institutions), we're committed to digital legal literacy in Pakistan.
          </p>

          <div className="trust-features">
            <div className="trust-item">
              <span>✅</span>
              <p>Accurate AI-Powered Legal Analysis</p>
            </div>
            <div className="trust-item">
              <span>✅</span>
              <p>Professional Lawyer Network</p>
            </div>
            <div className="trust-item">
              <span>✅</span>
              <p>Urdu Language Support</p>
            </div>
            <div className="trust-item">
              <span>✅</span>
              <p>Secure & Confidential</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <motion.div
          className="cta-content"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Ready to Get Legal Guidance?</h2>
          <p>Join thousands of Pakistanis using Voice2Law for legal clarity</p>
          
          <div className="cta-buttons">
            <motion.button
              className="primary-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Now
            </motion.button>
            <motion.button
              className="secondary-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Support
            </motion.button>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
