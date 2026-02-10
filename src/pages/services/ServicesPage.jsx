import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageHeader from '../../components/layout/PageHeader';
import styles from './ServicesPage.module.css';

const services = [
  {
    id: 'facebook',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
      </svg>
    ),
    title: 'Dịch Vụ Facebook',
    description: 'Giải pháp Marketing Facebook toàn diện từ xây dựng Fanpage, content, quảng cáo đến seeding chuyên nghiệp.',
    features: [
      'Tạo Fanpage chuẩn SEO',
      'Xây Fanpage triệu view Reels',
      'Chăm sóc Fanpage chuyên nghiệp',
      'Hệ thống Fanpage vệ tinh',
      'Seeding, đánh giá Fanpage',
      'Lên tích xanh Facebook'
    ],
    link: '/services/facebook',
    color: '#1877F2'
  },
  {
    id: 'zalo',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
      </svg>
    ),
    title: 'Dịch Vụ Zalo',
    description: 'Phát triển kênh Zalo Marketing hiệu quả với Group Zalo, OA và chiến lược tương tác chuyên nghiệp.',
    features: [
      'Marketing nhóm Zalo Full 1000 thành viên',
      'Chăm sóc nhóm Zalo tương tác',
      'Kéo thành viên chất lượng cao',
      'Tối ưu engagement nhóm',
      'Zalo OA Marketing',
      'Zalo Ads chuyên sâu'
    ],
    link: '/services/zalo',
    color: '#0068FF'
  },
  {
    id: 'other',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
      </svg>
    ),
    title: 'Dịch Vụ Khác',
    description: 'Các dịch vụ Marketing bổ sung giúp tối ưu hiện diện online và tăng uy tín thương hiệu.',
    features: [
      'Seeding, tăng mắt livestream MXH',
      'Tạo, seeding Google Map',
      'Tăng đánh giá Google Map',
      'Tối ưu Local SEO',
      'Xây Group Facebook',
      'Marketing TikTok, Instagram'
    ],
    link: '/services/other',
    color: '#e15732'
  }
];

const stats = [
  { number: '300+', label: 'Khách hàng tin tưởng' },
  { number: '500+', label: 'Dự án hoàn thành' },
  { number: '98%', label: 'Khách hàng hài lòng' },
  { number: '5+', label: 'Năm kinh nghiệm' }
];

const ServicesPage = () => {
  return (
    <>
      <Helmet>
        <title>Dịch Vụ Marketing Social - ViSocial</title>
        <meta name="description" content="Dịch vụ Marketing Social Media chuyên nghiệp: Facebook, Zalo, Google Map và nhiều hơn nữa. Giải pháp toàn diện cho doanh nghiệp." />
      </Helmet>

      <PageHeader 
        title="Dịch Vụ Marketing Social" 
        subtitle="Giải pháp Marketing đa nền tảng, tối ưu hiệu quả kinh doanh" 
      />

      <section className={styles.services}>
        <div className={styles.container}>
          {/* Stats */}
          <div className={styles.stats}>
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className={styles.statItem}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <span className={styles.statNumber}>{stat.number}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </motion.div>
            ))}
          </div>

          {/* Services Grid */}
          <div className={styles.grid}>
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                className={styles.card}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className={styles.cardIcon} style={{ background: service.color }}>
                  {service.icon}
                </div>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardDesc}>{service.description}</p>
                
                <ul className={styles.featureList}>
                  {service.features.map((feature, i) => (
                    <li key={i}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link to={service.link} className={styles.cardLink}>
                  Xem chi tiết
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Why Choose Us */}
          <div className={styles.whyUs}>
            <h2>Tại Sao Chọn Dịch Vụ Của ViSocial?</h2>
            <div className={styles.reasonsGrid}>
              <div className={styles.reason}>
                <div className={styles.reasonIcon}>🎯</div>
                <h4>Chiến lược rõ ràng</h4>
                <p>Phân tích kỹ lưỡng, đề xuất chiến lược phù hợp với từng ngành hàng</p>
              </div>
              <div className={styles.reason}>
                <div className={styles.reasonIcon}>👥</div>
                <h4>Đội ngũ chuyên gia</h4>
                <p>Team giàu kinh nghiệm, cập nhật xu hướng mới nhất</p>
              </div>
              <div className={styles.reason}>
                <div className={styles.reasonIcon}>📊</div>
                <h4>Báo cáo minh bạch</h4>
                <p>Báo cáo định kỳ chi tiết, số liệu rõ ràng</p>
              </div>
              <div className={styles.reason}>
                <div className={styles.reasonIcon}>💰</div>
                <h4>Chi phí hợp lý</h4>
                <p>Gói dịch vụ linh hoạt, tối ưu ngân sách</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className={styles.cta}>
            <h2>Bắt đầu phát triển kênh Marketing của bạn</h2>
            <p>Liên hệ ngay để được tư vấn giải pháp phù hợp nhất</p>
            <div className={styles.ctaButtons}>
              <Link to="/#contact" className={styles.ctaBtn}>
                Đăng ký tư vấn miễn phí
              </Link>
              <a href="tel:0987654321" className={styles.ctaBtnOutline}>
                Hotline: 0987.654.321
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;
