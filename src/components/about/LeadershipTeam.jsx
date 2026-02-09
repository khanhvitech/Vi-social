import { motion } from 'framer-motion';
import { leaders } from '../../data/teamMembers';
import styles from './LeadershipTeam.module.css';

const LeadershipTeam = () => {
  return (
    <section className={styles.leadership}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Ban Lãnh Đạo</h2>
          <p className={styles.subtitle}>
            Những người tiên phong dẫn dắt ViSocial phát triển
          </p>
        </div>

        <div className={styles.grid}>
          {leaders.map((leader, index) => (
            <motion.div
              key={leader.id}
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className={styles.imageWrapper}>
                <img src={leader.image} alt={leader.name} className={styles.image} />
              </div>
              <div className={styles.content}>
                <h3 className={styles.name}>{leader.name}</h3>
                <p className={styles.role}>{leader.role}</p>
                <p className={styles.description}>{leader.description}</p>
                <div className={styles.social}>
                  <a href={leader.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href={leader.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LeadershipTeam;
