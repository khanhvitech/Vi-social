import { motion } from 'framer-motion';
import { services } from '../../data/services';
import styles from './ServicesSection.module.css';

const ServicesSection = () => {
  const getIconClass = (color) => {
    switch (color) {
      case 'primary': return styles.iconPrimary;
      case 'blue': return styles.iconBlue;
      case 'purple': return styles.iconPurple;
      case 'pink': return styles.iconPink;
      default: return styles.iconPrimary;
    }
  };

  return (
    <section className={styles.services} id="services">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Dịch Vụ Của Chúng Tôi</h2>
          <p className={styles.subtitle}>
            Giải pháp marketing đa nền tảng, tối ưu hiệu quả cho doanh nghiệp của bạn
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className={`${styles.icon} ${getIconClass(service.iconColor)}`}>
                <i className={`fas ${service.icon}`}></i>
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <ul className={styles.list}>
                {service.items.map((item, i) => (
                  <li key={i}>
                    <i className="fas fa-check"></i>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a href={service.link} className={styles.link}>
                Tìm hiểu thêm 
                <i className="fas fa-arrow-right"></i>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
