import { motion } from 'framer-motion';
import { caseStudies } from '../../data/caseStudies';
import { Button } from '../ui';
import styles from './CaseStudies.module.css';

const CaseStudies = () => {
  return (
    <section className={styles.caseStudies}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Dự Án Tiêu Biểu</h2>
          <p className={styles.subtitle}>
            Những thành công mà chúng tôi đã cùng khách hàng đạt được
          </p>
        </div>

        <div className={styles.grid}>
          {caseStudies.map((caseStudy, index) => (
            <motion.div
              key={caseStudy.id}
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className={styles.imageWrapper}>
                <img src={caseStudy.image} alt={caseStudy.title} className={styles.image} />
                <span className={styles.category}>{caseStudy.category}</span>
              </div>
              <div className={styles.content}>
                <h3 className={styles.cardTitle}>{caseStudy.title}</h3>
                <p className={styles.description}>{caseStudy.description}</p>
                
                <div className={styles.results}>
                  {caseStudy.results.map((result, i) => (
                    <div key={i} className={styles.resultItem}>
                      <span className={styles.metric}>{result.metric}</span>
                      <span className={styles.label}>{result.label}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  variant="outline" 
                  size="medium"
                  href={caseStudy.link}
                  icon={<i className="fas fa-arrow-right"></i>}
                >
                  Xem chi tiết
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
