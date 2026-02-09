import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import PageHeader from '../../components/layout/PageHeader';
import styles from './TeamPage.module.css';

const teamMembers = [
  {
    id: 1,
    name: 'Nguyễn Văn Đạt',
    role: 'CEO & Founder',
    department: 'Ban lãnh đạo',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    description: '10+ năm kinh nghiệm trong lĩnh vực Digital Marketing',
    social: { facebook: '#', linkedin: '#' }
  },
  {
    id: 2,
    name: 'Trần Thị Hương',
    role: 'COO',
    department: 'Ban lãnh đạo',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    description: '8+ năm kinh nghiệm quản lý vận hành',
    social: { facebook: '#', linkedin: '#' }
  },
  {
    id: 3,
    name: 'Lê Minh Tuấn',
    role: 'CTO',
    department: 'Ban lãnh đạo',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    description: '12+ năm phát triển phần mềm và công nghệ',
    social: { facebook: '#', linkedin: '#' }
  },
  {
    id: 4,
    name: 'Phạm Văn Hoàng',
    role: 'Marketing Director',
    department: 'Marketing',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    description: 'Chuyên gia chiến lược Marketing',
    social: { facebook: '#', linkedin: '#' }
  },
  {
    id: 5,
    name: 'Nguyễn Thị Lan',
    role: 'Team Leader Facebook',
    department: 'Marketing',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    description: 'Chuyên gia Facebook Marketing',
    social: { facebook: '#', linkedin: '#' }
  },
  {
    id: 6,
    name: 'Trần Văn Nam',
    role: 'Team Leader Zalo',
    department: 'Marketing',
    image: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&h=400&fit=crop',
    description: 'Chuyên gia Zalo Marketing',
    social: { facebook: '#', linkedin: '#' }
  },
  {
    id: 7,
    name: 'Lê Thị Mai',
    role: 'Content Manager',
    department: 'Content',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop',
    description: 'Quản lý nội dung sáng tạo',
    social: { facebook: '#', linkedin: '#' }
  },
  {
    id: 8,
    name: 'Hoàng Văn Dũng',
    role: 'Senior Developer',
    department: 'Công nghệ',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
    description: 'Phát triển phần mềm Marketing',
    social: { facebook: '#', linkedin: '#' }
  }
];

const departments = ['Tất cả', 'Ban lãnh đạo', 'Marketing', 'Content', 'Công nghệ'];

const TeamPage = () => {
  return (
    <>
      <Helmet>
        <title>Đội Ngũ Nhân Sự - ViSocial</title>
        <meta name="description" content="Gặp gỡ đội ngũ chuyên gia Marketing Social Media tại ViSocial - Những con người tài năng và nhiệt huyết." />
      </Helmet>

      <PageHeader 
        title="Đội Ngũ Nhân Sự" 
        subtitle="Những con người tài năng, nhiệt huyết cùng chung sứ mệnh" 
      />

      <section className={styles.team}>
        <div className={styles.container}>
          {/* Stats */}
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>30+</span>
              <span className={styles.statLabel}>Nhân sự</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>5+</span>
              <span className={styles.statLabel}>Năm kinh nghiệm TB</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>10+</span>
              <span className={styles.statLabel}>Chứng chỉ quốc tế</span>
            </div>
          </div>

          {/* Team Grid */}
          <div className={styles.grid}>
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                className={styles.card}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className={styles.imageWrapper}>
                  <img src={member.image} alt={member.name} className={styles.image} />
                  <div className={styles.overlay}>
                    <div className={styles.social}>
                      <a href={member.social.facebook} target="_blank" rel="noopener noreferrer">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                        </svg>
                      </a>
                      <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                          <rect x="2" y="9" width="4" height="12"/>
                          <circle cx="4" cy="4" r="2"/>
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
                <div className={styles.info}>
                  <span className={styles.department}>{member.department}</span>
                  <h3 className={styles.name}>{member.name}</h3>
                  <p className={styles.role}>{member.role}</p>
                  <p className={styles.description}>{member.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Join Us CTA */}
          <div className={styles.joinUs}>
            <h2>Bạn muốn gia nhập đội ngũ?</h2>
            <p>Chúng tôi luôn tìm kiếm những tài năng mới. Hãy gửi CV của bạn!</p>
            <a href="/about/careers" className={styles.ctaBtn}>
              Xem vị trí tuyển dụng
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default TeamPage;
