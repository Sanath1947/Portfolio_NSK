import { motion } from 'framer-motion';
import { FiCloud, FiTrendingUp, FiDollarSign, FiShield } from 'react-icons/fi';
import './About.css';

const About = () => {
    const highlights = [
        {
            icon: <FiCloud />,
            title: 'High Availability',
            description: 'Designing resilient systems'
        },
        {
            icon: <FiTrendingUp />,
            title: 'Scalability',
            description: 'Building for growth'
        },
        {
            icon: <FiDollarSign />,
            title: 'Cost Optimization',
            description: 'Maximizing efficiency'
        },
        {
            icon: <FiShield />,
            title: 'Reliability',
            description: 'Ensuring uptime'
        }
    ];

    return (
        <section id="about" className="section about">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">About Me</h2>
                </motion.div>

                <div className="about-content">
                    <motion.div
                        className="about-text"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <p className="about-intro">
                            I'm a passionate <strong>AWS Engineer</strong> with <strong>3.6 years of experience</strong> in
                            designing and implementing cloud-native solutions. My expertise lies in building
                            robust, scalable infrastructure that drives business success.
                        </p>

                        <p>
                            Throughout my career, I've specialized in <strong>AWS infrastructure</strong>,
                            <strong> CI/CD pipelines</strong>, <strong>containerization</strong>, and
                            <strong> automation</strong>. I thrive on solving complex technical challenges
                            and optimizing systems for peak performance.
                        </p>

                        <p>
                            My approach centers on four key principles: ensuring <strong>high availability</strong>,
                            designing for <strong>scalability</strong>, implementing <strong>cost optimization</strong>
                            strategies, and maintaining <strong>reliability</strong> across all systems.
                        </p>
                    </motion.div>

                    <motion.div
                        className="about-highlights"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        {highlights.map((item, index) => (
                            <motion.div
                                key={index}
                                className="highlight-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.1 * index }}
                                whileHover={{ scale: 1.05 }}
                            >
                                <div className="highlight-icon">{item.icon}</div>
                                <h4>{item.title}</h4>
                                <p>{item.description}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
