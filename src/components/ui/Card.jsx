import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import styles from './Card.module.css';

const Card = ({ 
  children, 
  variant = 'default',
  hover = true,
  className = '',
  animate = false,
  delay = 0,
  ...props 
}) => {
  const cardClasses = [
    styles.card,
    styles[variant],
    hover ? styles.hover : '',
    className
  ].filter(Boolean).join(' ');

  if (animate) {
    return (
      <motion.div 
        className={cardClasses}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay }}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={cardClasses} {...props}>
      {children}
    </div>
  );
};

Card.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['default', 'bordered', 'shadow', 'gradient']),
  hover: PropTypes.bool,
  className: PropTypes.string,
  animate: PropTypes.bool,
  delay: PropTypes.number
};

export default Card;
