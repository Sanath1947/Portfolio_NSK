import { motion } from 'framer-motion';
import { FiAward, FiCalendar, FiMapPin } from 'react-icons/fi';
import './Education.css';

const Education = () => {
    return (
        <section id="education" className="section education">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">Education</h2>
                </motion.div>

                <motion.div
                    className="education-card"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <div className="education-icon">
                        <FiAward />
                    </div>

                    <div className="education-content">
                        <h3 className="education-degree">Bachelor of Technology</h3>
                        <h4 className="education-major">Electrical & Electronics Engineering</h4>
                        <p className="education-institution">
                            Kakatiya Institute of Technology and Science, Warangal
                        </p>

                        <div className="education-details">
                            <div className="education-detail">
                                <FiCalendar />
                                <span>2017 – 2021</span>
                            </div>
                            <div className="education-detail">
                                <FiAward />
                                <span>CGPA: 7.0</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Education;
