import { motion } from 'framer-motion';
import './Card.css';

const Card = ({ children, className = '', delay = 0 }) => {
    return (
        <motion.div
            className={`card ${className}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay }}
            whileHover={{ y: -5 }}
        >
            {children}
        </motion.div>
    );
};

export default Card;
