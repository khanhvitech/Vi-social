import { motion } from 'framer-motion';
import { teamMembers } from '../../data/teamMembers';
import styles from './TeamMembers.module.css';

const TeamMembers = () => {
  // Extended team members for display
  const extendedTeam = [
    ...teamMembers,
    {
      id: 5,
      name: 'Võ Thanh Tùng',
      role: 'Content Specialist',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face'
    },
    {
      id: 6,
      name: 'Nguyễn Thị Lan',
      role: 'Ads Specialist',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face'
    }
  ];

  return (
    <section className={styles.teamMembers} id="team">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Đội Ngũ Nhân Sự</h2>
          <p className={styles.subtitle}>
            Những con người tài năng và tận tâm đằng sau thành công của ViSocial
          </p>
        </div>

        <div className={styles.grid}>
          {extendedTeam.map((member, index) => (
            <motion.div
              key={member.id}
              className={styles.card}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className={styles.imageWrapper}>
                <img src={member.image} alt={member.name} className={styles.image} />
              </div>
              <h3 className={styles.name}>{member.name}</h3>
              <p className={styles.role}>{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamMembers;
