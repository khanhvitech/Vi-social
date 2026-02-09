import { motion } from 'framer-motion';
import styles from './AboutIntro.module.css';

const AboutIntro = () => {
  return (
    <section className={styles.intro}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <motion.div 
            className={styles.content}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className={styles.title}>Về ViSocial</h2>
            <p>
              ViSocial được thành lập với sứ mệnh mang đến những giải pháp Marketing Social Media 
              toàn diện và hiệu quả nhất cho các doanh nghiệp Việt Nam. Chúng tôi tin rằng mỗi 
              doanh nghiệp đều xứng đáng có một chiến lược marketing chuyên nghiệp.
            </p>
            <p>
              Với đội ngũ hơn 30 chuyên gia giàu kinh nghiệm, chúng tôi đã đồng hành cùng hơn 300 
              khách hàng từ startup đến các tập đoàn lớn, giúp họ xây dựng thương hiệu mạnh mẽ 
              trên các nền tảng mạng xã hội.
            </p>
            <p>
              ViSocial không chỉ là đơn vị cung cấp dịch vụ, mà còn là đối tác chiến lược, 
              đồng hành cùng khách hàng trong hành trình phát triển và chinh phục những mục tiêu 
              kinh doanh đầy tham vọng.
            </p>
          </motion.div>

          <motion.div 
            className={styles.imageWrapper}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=500&fit=crop" 
              alt="ViSocial Team" 
              className={styles.image}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutIntro;
