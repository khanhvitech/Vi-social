import { motion } from 'framer-motion';
import { blogPosts } from '../../data/blogPosts';
import styles from './BlogSection.module.css';

const BlogSection = () => {
  return (
    <section className={styles.blog}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Tin Tức Marketing</h2>
          <p className={styles.subtitle}>
            Cập nhật những xu hướng và chiến lược marketing mới nhất
          </p>
        </div>

        <div className={styles.grid}>
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className={styles.imageWrapper}>
                <img src={post.image} alt={post.title} className={styles.image} />
              </div>
              <div className={styles.content}>
                <div className={styles.meta}>
                  <span className={styles.date}>
                    <i className="far fa-calendar"></i>
                    {post.date}
                  </span>
                  <span className={styles.category}>
                    <i className="far fa-folder"></i>
                    {post.category}
                  </span>
                </div>
                <h3 className={styles.cardTitle}>{post.title}</h3>
                <p className={styles.excerpt}>{post.excerpt}</p>
                <a href={post.link} className={styles.link}>
                  Đọc thêm
                  <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <div className={styles.viewAll}>
          <a href="/blog" className={styles.viewAllBtn}>
            Xem tất cả bài viết
            <i className="fas fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
