import { motion } from 'framer-motion';
import { FiBriefcase, FiCalendar } from 'react-icons/fi';
import './Experience.css';

const Experience = () => {
    const achievements = [
        'Designed and deployed AWS infrastructure using Terraform for scalable cloud solutions',
        'Built Jenkins CI/CD pipelines for Java and Node.js applications',
        'Managed Kubernetes clusters on EKS for containerized workloads',
        'Implemented monitoring using Prometheus & Grafana for real-time insights',
        'Optimized Kubernetes resources reducing costs by 15%',
        'Automated backups and disaster recovery using Python scripts',
        'Implemented GitOps deployment workflows using ArgoCD',
        'Ensured 99.9% availability with ELB & Auto Scaling configurations',
        'Led knowledge-sharing sessions on AWS & CI/CD best practices'
    ];

    return (
        <section id="experience" className="section experience">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">Professional Experience</h2>
                </motion.div>

                <motion.div
                    className="experience-card"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <div className="experience-header">
                        <div className="experience-title-section">
                            <div className="experience-icon">
                                <FiBriefcase />
                            </div>
                            <div>
                                <h3 className="experience-role">AWS Engineer</h3>
                                <h4 className="experience-company">SPIL Technologies</h4>
                            </div>
                        </div>
                        <div className="experience-duration">
                            <FiCalendar />
                            <span>Oct 2021 – Mar 2025</span>
                        </div>
                    </div>

                    <div className="experience-achievements">
                        <h4 className="achievements-title">Key Achievements</h4>
                        <ul className="achievements-list">
                            {achievements.map((achievement, index) => (
                                <motion.li
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: 0.05 * index }}
                                >
                                    {achievement}
                                </motion.li>
                            ))}
                        </ul>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Experience;
