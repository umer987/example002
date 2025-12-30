import React from 'react'
import { motion } from 'framer-motion'
import './AboutPage.css'

export default function AboutPage() {
  const teamMembers = [
    {
      id: 1,
      name: 'Syed Muhammad Umer',
      role: 'Founder & Lead Developer',
      expertise: 'AI/ML & Full-Stack Development',
      bio: 'Tech innovator specializing in AI-powered legal solutions for Pakistan',
      icon: '👨‍💼',
      color: '#3b82f6'
    },
    {
      id: 2,
      name: 'Muhammad Shah Mir Iqbal',
      role: 'Legal Advisor',
      expertise: 'Pakistani Constitutional Law',
      bio: 'Expert in Pakistani legal framework and digital legal solutions',
      icon: '👨‍⚖️',
      color: '#10b981'
    },
    {
      id: 3,
      name: 'Rameel Khan',
      role: 'Product Designer',
      expertise: 'UI/UX Design',
      bio: 'Creating intuitive interfaces for accessible legal technology',
      icon: '👨‍🎨',
      color: '#f59e0b'
    },
    {
      id: 4,
      name: 'Ahmed Ali Ghori',
      role: 'Data & Analytics',
      expertise: 'Data Science & ML',
      bio: 'Building intelligent systems for legal document analysis',
      icon: '👨‍💻',
      color: '#ef4444'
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
    <div className="about-page">
      {/* Header Section */}
      <section className="about-header">
        <motion.div
          className="header-content"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>About Voice2Law</h1>
          <p>Revolutionizing Legal Access in Pakistan Through AI & Urdu Language</p>
        </motion.div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <motion.div
          className="mission-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Our Mission</h2>
          <p>
            Voice2Law is dedicated to bridging the gap between ordinary Pakistanis and the legal system. 
            Through AI-powered Urdu voice recognition and intelligent legal guidance, we empower citizens 
            with knowledge of their legal rights and access to professional lawyers.
          </p>

          <div className="mission-grid">
            <div className="mission-item">
              <span className="mission-icon">🎯</span>
              <h3>Accessibility</h3>
              <p>Making legal information available in Urdu for millions</p>
            </div>

            <div className="mission-item">
              <span className="mission-icon">🔒</span>
              <h3>Trust & Security</h3>
              <p>Protecting user data with enterprise-grade security</p>
            </div>

            <div className="mission-item">
              <span className="mission-icon">⚡</span>
              <h3>Speed</h3>
              <p>Instant legal guidance without complex procedures</p>
            </div>

            <div className="mission-item">
              <span className="mission-icon">🌍</span>
              <h3>SDG 16 Support</h3>
              <p>Building institutions for peace and justice</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Meet Our Team
        </motion.h2>

        <motion.div
          className="team-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {teamMembers.map((member) => (
            <motion.div
              key={member.id}
              className="team-card"
              variants={itemVariants}
              whileHover={{
                y: -10,
                boxShadow: `0 20px 50px rgba(${
                  member.color === '#3b82f6' ? '59, 130, 246' :
                  member.color === '#10b981' ? '16, 185, 129' :
                  member.color === '#f59e0b' ? '245, 158, 11' :
                  '239, 68, 68'
                }, 0.2)`
              }}
              style={{ '--member-color': member.color }}
            >
              <div className="team-avatar">
                <div className="avatar-icon">{member.icon}</div>
              </div>

              <div className="team-info">
                <h3>{member.name}</h3>
                <p className="role">{member.role}</p>
                <p className="expertise">{member.expertise}</p>
                <p className="bio">{member.bio}</p>
              </div>

              <motion.div
                className="hover-overlay"
                whileHover={{ opacity: 1 }}
                initial={{ opacity: 0 }}
              >
                <button className="connect-button">Connect</button>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Vision Section */}
      <section className="vision-section">
        <motion.div
          className="vision-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Our Vision</h2>
          
          <div className="vision-points">
            <div className="vision-item">
              <h4>🤖 Advanced AI</h4>
              <p>Leveraging cutting-edge AI and Whisper API for accurate Urdu speech recognition</p>
            </div>

            <div className="vision-item">
              <h4>⚖️ Legal Expertise</h4>
              <p>Combining AI insights with real lawyer networks for comprehensive guidance</p>
            </div>

            <div className="vision-item">
              <h4>🇵🇰 Pakistan-Centric</h4>
              <p>Deep integration with Pakistani legal system, culture, and Islamic principles</p>
            </div>

            <div className="vision-item">
              <h4>📱 Mobile-First</h4>
              <p>Accessible on all devices with seamless WhatsApp integration</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <motion.div
          className="values-content"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Core Values</h2>
          
          <div className="values-grid">
            <div className="value-card">
              <span className="value-icon">✨</span>
              <h3>Innovation</h3>
              <p>Pioneering AI-powered legal solutions</p>
            </div>

            <div className="value-card">
              <span className="value-icon">🤝</span>
              <h3>Collaboration</h3>
              <p>Working with lawyers and experts nationwide</p>
            </div>

            <div className="value-card">
              <span className="value-icon">🛡️</span>
              <h3>Integrity</h3>
              <p>Upholding highest ethical standards</p>
            </div>

            <div className="value-card">
              <span className="value-icon">👥</span>
              <h3>Inclusivity</h3>
              <p>Serving all Pakistanis regardless of background</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <motion.div
          className="cta-content"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Join Us in Our Mission</h2>
          <p>Help us make legal justice accessible to all Pakistanis</p>
          
          <motion.button
            className="cta-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Involved
          </motion.button>
        </motion.div>
      </section>
    </div>
  )
}
