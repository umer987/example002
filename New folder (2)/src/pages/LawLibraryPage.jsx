import React from 'react'
import { motion } from 'framer-motion'
import './LawLibraryPage.css'

export default function LawLibraryPage() {
  const lawCategories = [
    {
      id: 1,
      title: 'Criminal Law',
      description: 'Cases involving crimes, penalties, and legal justice processes',
      icon: '⚔️',
      color: '#3b82f6',
      details: ['Theft & Robbery', 'Assault & Violence', 'Fraud & Forgery', 'Drug-Related Crimes']
    },
    {
      id: 2,
      title: 'Property Law',
      description: 'Land ownership, real estate disputes, and property rights',
      icon: '🏠',
      color: '#10b981',
      details: ['Land Disputes', 'Property Transfer', 'Tenant Rights', 'Inheritance']
    },
    {
      id: 3,
      title: 'Family & Marital Law',
      description: 'Nikah, Talaaq, marriage contracts, and family matters',
      icon: '👨‍👩‍👧‍👦',
      color: '#f59e0b',
      details: ['Nikah (Marriage)', 'Talaaq (Divorce)', 'Custody Rights', 'Mahr & Maintenance']
    },
    {
      id: 4,
      title: 'Inheritance Law',
      description: 'Property distribution, wills, and succession planning',
      icon: '📜',
      color: '#ef4444',
      details: ['Succession Rights', 'Wills & Testaments', 'Distribution Rules', 'Guardianship']
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <div className="law-library-page">
      {/* Header Section */}
      <section className="library-header">
        <motion.div
          className="header-content"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>Legal Categories</h1>
          <p>Explore comprehensive legal information across major Pakistani law categories</p>
        </motion.div>
      </section>

      {/* Law Categories Grid */}
      <section className="categories-section">
        <motion.div
          className="categories-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {lawCategories.map((category) => (
            <motion.div
              key={category.id}
              className="category-card"
              variants={itemVariants}
              whileHover={{
                y: -15,
                boxShadow: `0 20px 50px rgba(${
                  category.color === '#3b82f6' ? '59, 130, 246' :
                  category.color === '#10b981' ? '16, 185, 129' :
                  category.color === '#f59e0b' ? '245, 158, 11' :
                  '239, 68, 68'
                }, 0.2)`
              }}
              style={{ '--category-color': category.color }}
            >
              <div className="card-background">
                <div className="card-glow"></div>
              </div>

              <div className="card-content">
                <div className="category-icon">{category.icon}</div>
                
                <h3>{category.title}</h3>
                <p className="category-description">{category.description}</p>

                <div className="category-details">
                  <h4>Key Topics:</h4>
                  <ul>
                    {category.details.map((detail, idx) => (
                      <li key={idx}>
                        <span className="detail-dot">•</span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                <motion.button
                  className="explore-button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Learn More →
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Information Section */}
      <section className="info-section">
        <motion.div
          className="info-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Understanding Pakistani Legal System</h2>
          
          <div className="info-grid">
            <div className="info-box">
              <h4>📋 Constitution & Courts</h4>
              <p>The legal system is based on English common law, Islamic law, and the Constitution of Pakistan.</p>
            </div>

            <div className="info-box">
              <h4>⚖️ Legal Hierarchy</h4>
              <p>District Court → High Court → Supreme Court of Pakistan provides different levels of justice.</p>
            </div>

            <div className="info-box">
              <h4>🇵🇰 Islamic Principles</h4>
              <p>Many family law matters follow Islamic principles (Sharia) alongside Pakistani statutes.</p>
            </div>

            <div className="info-box">
              <h4>📚 Legal Resources</h4>
              <p>Voice2Law provides accessible information across multiple legal domains in Urdu.</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Search/Filter Section */}
      <section className="search-section">
        <motion.div
          className="search-content"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Find Your Legal Answer</h2>
          <p>Use Voice2Law to ask questions about any legal category and get instant guidance</p>
          
          <motion.button
            className="cta-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Ask a Question Now 🎤
          </motion.button>
        </motion.div>
      </section>
    </div>
  )
}
