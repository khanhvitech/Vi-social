import { motion } from 'framer-motion';
import PropTypes from 'prop-types';
import { Button } from '../ui';
import styles from './HeroSection.module.css';

const HeroSection = ({ onOpenConsult }) => {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>
      <div className={styles.container}>
        <motion.h1 
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Giải Pháp Marketing Social Media Toàn Diện
        </motion.h1>
        
        <motion.p 
          className={styles.subtitle}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          Đồng hành cùng 300+ khách hàng chinh phục mục tiêu kinh doanh
        </motion.p>

        <motion.div 
          className={styles.buttons}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <Button 
            variant="white" 
            size="large"
            href="#services"
          >
            Khám phá dịch vụ
          </Button>
          <Button 
            variant="outline" 
            size="large"
            onClick={onOpenConsult}
            className={styles.outlineBtn}
          >
            Tư vấn miễn phí
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

HeroSection.propTypes = {
  onOpenConsult: PropTypes.func
};

export default HeroSection;
