import { motion } from 'framer-motion';
import styles from './ClientsSection.module.css';

const ClientsSection = () => {
  // Placeholder client logos
  const clients = Array.from({ length: 8 }, (_, i) => ({
    id: i + 1,
    name: `Khách hàng ${i + 1}`
  }));

  return (
    <section className={styles.clients}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Khách Hàng Tiêu Biểu</h2>
          <p className={styles.subtitle}>
            Chúng tôi đã giúp 100+ thương hiệu phát triển mạnh mẽ trên các nền tảng mạng xã hội
          </p>
        </div>

        <motion.div 
          className={styles.grid}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {clients.map((client, index) => (
            <motion.div
              key={client.id}
              className={styles.logoContainer}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className={styles.logoPlaceholder}>
                <span>Logo {client.id}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ClientsSection;
