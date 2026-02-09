import { motion } from 'framer-motion';
import { teamMembers } from '../../data/teamMembers';
import styles from './TeamSection.module.css';

const TeamSection = () => {
  return (
    <section className={styles.team}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Đội Ngũ Của Chúng Tôi</h2>
          <p className={styles.subtitle}>
            Những chuyên gia giàu kinh nghiệm, tận tâm với sự phát triển của khách hàng
          </p>
        </div>

        <div className={styles.grid}>
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className={styles.imageWrapper}>
                <img src={member.image} alt={member.name} className={styles.image} />
              </div>
              <h3 className={styles.name}>{member.name}</h3>
              <p className={styles.role}>{member.role}</p>
              <div className={styles.social}>
                <a href={member.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
