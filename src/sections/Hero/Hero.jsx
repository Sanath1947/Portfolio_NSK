import { motion } from 'framer-motion';
import { FiDownload, FiMail } from 'react-icons/fi';
import Button from '../../components/Button/Button';
import { smoothScroll } from '../../utils/smoothScroll';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-background">
                <div className="gradient-orb orb-1"></div>
                <div className="gradient-orb orb-2"></div>
                <div className="gradient-orb orb-3"></div>
            </div>

            <div className="container hero-container">
                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.div
                        className="hero-greeting"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                    >
                        👋 Hello, I'm
                    </motion.div>

                    <motion.h1
                        className="hero-name"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                    >
                        Sanath Kumar Nedunuri
                    </motion.h1>

                    <motion.div
                        className="hero-role"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                    >
                        <span className="role-text">AWS Engineer</span>
                        <span className="role-separator">/</span>
                        <span className="role-text">DevOps Engineer</span>
                    </motion.div>

                    <motion.div
                        className="hero-location"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8, duration: 0.6 }}
                    >
                        📍 Hyderabad, India
                    </motion.div>

                    <motion.p
                        className="hero-tagline"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 0.8 }}
                    >
                        Results-oriented AWS Engineer with 3.6 years of experience building
                        scalable, fault-tolerant cloud infrastructure.
                    </motion.p>

                    <motion.div
                        className="hero-cta"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2, duration: 0.8 }}
                    >
                        <Button
                            variant="primary"
                            icon={<FiDownload />}
                            href="/resume.pdf"
                            download
                        >
                            Download Resume
                        </Button>
                        <Button
                            variant="outline"
                            icon={<FiMail />}
                            onClick={() => smoothScroll('contact')}
                        >
                            Contact Me
                        </Button>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
