import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Button } from '../components/ui';
import styles from './NotFoundPage.module.css';

const NotFoundPage = () => {
  return (
    <>
      <Helmet>
        <title>404 - Không tìm thấy trang | ViSocial</title>
        <meta name="description" content="Trang bạn tìm kiếm không tồn tại." />
      </Helmet>

      <section className={styles.notFound}>
        <div className={styles.container}>
          <motion.div 
            className={styles.content}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className={styles.errorCode}>404</h1>
            <h2 className={styles.title}>Không Tìm Thấy Trang</h2>
            <p className={styles.description}>
              Xin lỗi, trang bạn đang tìm kiếm không tồn tại hoặc đã bị di chuyển.
            </p>
            <div className={styles.actions}>
              <Button variant="primary" size="large">
                <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>
                  Về Trang Chủ
                </Link>
              </Button>
              <Button variant="outline" size="large">
                <Link to="/contact" style={{ color: 'inherit', textDecoration: 'none' }}>
                  Liên Hệ Hỗ Trợ
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default NotFoundPage;
