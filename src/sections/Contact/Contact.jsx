import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // UI only - no actual submission
        alert('This is a demo contact form. In production, this would send your message.');
        setFormData({ name: '', email: '', message: '' });
    };

    const contactInfo = [
        {
            icon: <FiMapPin />,
            label: 'Location',
            value: 'Hyderabad, India'
        },
        {
            icon: <FiMail />,
            label: 'Email',
            value: 'sanathnedunuri@gmail.com',
            link: 'mailto:sanathnedunuri@gmail.com'
        },
        {
            icon: <FiPhone />,
            label: 'Phone',
            value: '+91 9100346751',
            link: 'tel:+919100346751'
        }
    ];

    const socialLinks = [
        {
            icon: <FiGithub />,
            label: 'GitHub',
            link: '#'
        },
        {
            icon: <FiLinkedin />,
            label: 'LinkedIn',
            link: '#'
        }
    ];

    return (
        <section id="contact" className="section contact">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">Get In Touch</h2>
                </motion.div>

                <div className="contact-content">
                    <motion.div
                        className="contact-info-section"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h3 className="contact-subtitle">Contact Information</h3>
                        <p className="contact-description">
                            Feel free to reach out for collaborations, opportunities, or just a friendly chat about DevOps and cloud technologies.
                        </p>

                        <div className="contact-info-list">
                            {contactInfo.map((info, index) => (
                                <motion.div
                                    key={index}
                                    className="contact-info-item"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: 0.1 * index }}
                                >
                                    <div className="contact-info-icon">{info.icon}</div>
                                    <div className="contact-info-details">
                                        <div className="contact-info-label">{info.label}</div>
                                        {info.link ? (
                                            <a href={info.link} className="contact-info-value">
                                                {info.value}
                                            </a>
                                        ) : (
                                            <div className="contact-info-value">{info.value}</div>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="social-links">
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.link}
                                    className="social-link"
                                    aria-label={social.label}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        className="contact-form-section"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="name">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="Your name"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    placeholder="your.email@example.com"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows="5"
                                    placeholder="Your message..."
                                ></textarea>
                            </div>

                            <button type="submit" className="submit-button">
                                <FiSend />
                                <span>Send Message</span>
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
