import React, { useState } from 'react'
import { motion } from 'framer-motion'
import './FindLawyersPage.css'

export default function FindLawyersPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const lawyers = [
    {
      id: 1,
      name: 'Advocate Fatima Khan',
      specialization: 'Family & Marital Law',
      category: 'family',
      experience: '15+ years',
      location: 'Karachi',
      rating: 4.9,
      whatsapp: '+92-300-XXXXXXX',
      bio: 'Expert in Nikah, Talaaq, and family disputes',
      icon: '👩‍⚖️'
    },
    {
      id: 2,
      name: 'Advocate Muhammad Asad',
      specialization: 'Criminal Law',
      category: 'criminal',
      experience: '20+ years',
      location: 'Lahore',
      rating: 4.8,
      whatsapp: '+92-300-XXXXXXX',
      bio: 'Defending criminal cases with expertise',
      icon: '👨‍⚖️'
    },
    {
      id: 3,
      name: 'Advocate Sarah Ali',
      specialization: 'Property Law',
      category: 'property',
      experience: '12+ years',
      location: 'Islamabad',
      rating: 4.9,
      whatsapp: '+92-300-XXXXXXX',
      bio: 'Property disputes and real estate solutions',
      icon: '👩‍⚖️'
    },
    {
      id: 4,
      name: 'Advocate Hassan Malik',
      specialization: 'Inheritance Law',
      category: 'inheritance',
      experience: '18+ years',
      location: 'Rawalpindi',
      rating: 4.7,
      whatsapp: '+92-300-XXXXXXX',
      bio: 'Succession planning and inheritance matters',
      icon: '👨‍⚖️'
    },
    {
      id: 5,
      name: 'Advocate Amina Raza',
      specialization: 'Family & Property Law',
      category: 'family',
      experience: '14+ years',
      location: 'Karachi',
      rating: 4.8,
      whatsapp: '+92-300-XXXXXXX',
      bio: 'Combined expertise in family and property law',
      icon: '👩‍⚖️'
    },
    {
      id: 6,
      name: 'Advocate Ali Raza',
      specialization: 'Criminal Law',
      category: 'criminal',
      experience: '16+ years',
      location: 'Faisalabad',
      rating: 4.7,
      whatsapp: '+92-300-XXXXXXX',
      bio: 'Criminal defense and legal representation',
      icon: '👨‍⚖️'
    }
  ]

  const filteredLawyers = selectedCategory === 'all' 
    ? lawyers 
    : lawyers.filter(lawyer => lawyer.category === selectedCategory)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <div className="find-lawyers-page">
      {/* Header Section */}
      <section className="lawyers-header">
        <motion.div
          className="header-content"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>Find a Lawyer</h1>
          <p>Connect with experienced legal professionals in Pakistan</p>
        </motion.div>
      </section>

      {/* Search & Filter Section */}
      <section className="search-filter-section">
        <motion.div
          className="filter-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2>Filter by Specialization</h2>
          
          <div className="filter-buttons">
            <motion.button
              className={`filter-btn ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('all')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              All Lawyers
            </motion.button>

            <motion.button
              className={`filter-btn ${selectedCategory === 'family' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('family')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Family Law
            </motion.button>

            <motion.button
              className={`filter-btn ${selectedCategory === 'criminal' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('criminal')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Criminal Law
            </motion.button>

            <motion.button
              className={`filter-btn ${selectedCategory === 'property' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('property')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Property Law
            </motion.button>

            <motion.button
              className={`filter-btn ${selectedCategory === 'inheritance' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('inheritance')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Inheritance Law
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* Lawyers Grid */}
      <section className="lawyers-grid-section">
        <motion.div
          className="lawyers-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {filteredLawyers.map((lawyer) => (
            <motion.div
              key={lawyer.id}
              className="lawyer-card"
              variants={itemVariants}
              whileHover={{
                y: -10,
                boxShadow: '0 20px 50px rgba(16, 185, 129, 0.2)'
              }}
            >
              <div className="card-header">
                <span className="lawyer-icon">{lawyer.icon}</span>
                <div className="rating">
                  <span className="star">⭐</span>
                  <span className="rating-value">{lawyer.rating}</span>
                </div>
              </div>

              <div className="card-content">
                <h3>{lawyer.name}</h3>
                <p className="specialization">{lawyer.specialization}</p>
                
                <div className="lawyer-details">
                  <div className="detail">
                    <span className="label">📍 Location:</span>
                    <span className="value">{lawyer.location}</span>
                  </div>
                  <div className="detail">
                    <span className="label">💼 Experience:</span>
                    <span className="value">{lawyer.experience}</span>
                  </div>
                </div>

                <p className="bio">{lawyer.bio}</p>

                <motion.a
                  href={`https://wa.me/${lawyer.whatsapp.replace(/[\s-]/g, '').replace('+', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="whatsapp-icon">💬</span>
                  <span>WhatsApp Contact</span>
                </motion.a>
              </div>

              <div className="card-glow"></div>
            </motion.div>
          ))}
        </motion.div>

        {filteredLawyers.length === 0 && (
          <motion.div
            className="no-results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p>No lawyers found in this category. Try another specialization.</p>
          </motion.div>
        )}
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <motion.div
          className="how-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>How It Works</h2>
          
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h4>Find Your Lawyer</h4>
              <p>Browse our network of experienced legal professionals</p>
            </div>

            <div className="step-arrow">→</div>

            <div className="step">
              <div className="step-number">2</div>
              <h4>Click WhatsApp</h4>
              <p>Connect directly with the lawyer via WhatsApp</p>
            </div>

            <div className="step-arrow">→</div>

            <div className="step">
              <div className="step-number">3</div>
              <h4>Get Guidance</h4>
              <p>Receive professional legal advice and support</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <motion.div
          className="faq-content"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Frequently Asked Questions</h2>
          
          <div className="faq-items">
            <div className="faq-item">
              <h4>🔒 Is my conversation secure?</h4>
              <p>Yes, all conversations through WhatsApp are encrypted and confidential between you and the lawyer.</p>
            </div>

            <div className="faq-item">
              <h4>💰 What are the consultation fees?</h4>
              <p>Fees vary by lawyer. Discuss pricing directly with the lawyer through WhatsApp.</p>
            </div>

            <div className="faq-item">
              <h4>🌍 Can I consult from anywhere?</h4>
              <p>Yes, most lawyers offer online consultations via WhatsApp, video call, or phone.</p>
            </div>

            <div className="faq-item">
              <h4>📱 What if I need urgent help?</h4>
              <p>Contact the lawyer directly through WhatsApp for urgent matters. Many offer emergency support.</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="lawyers-cta">
        <motion.div
          className="cta-content"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Didn't Find Your Lawyer?</h2>
          <p>Use Voice2Law to describe your legal issue and get AI guidance</p>
          
          <motion.button
            className="ai-guidance-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Ask AI Legal Assistant 🎤
          </motion.button>
        </motion.div>
      </section>
    </div>
  )
}
