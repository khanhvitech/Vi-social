import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/layout/PageHeader';
import { Button } from '../../components/ui';
import styles from './ServiceDetailPage.module.css';

const otherServices = [
  {
    id: 1,
    title: 'Seeding & Tăng Mắt Livestream',
    description: 'Dịch vụ tăng người xem livestream, seeding bình luận cho các nền tảng MXH.',
    features: [
      'Tăng mắt livestream Facebook, TikTok',
      'Người xem thật, tài khoản Việt Nam',
      'Seeding bình luận tự nhiên',
      'Tốc độ và số lượng tùy chỉnh',
      'Hỗ trợ realtime',
      'Giá cạnh tranh nhất thị trường'
    ],
    price: 'Từ 500.000đ/phiên',
    duration: 'Theo phiên',
    popular: true
  },
  {
    id: 2,
    title: 'Tạo & Seeding Google Map',
    description: 'Tạo và tối ưu Google Business Profile, seeding đánh giá cho doanh nghiệp.',
    features: [
      'Tạo Google Business Profile',
      'Tối ưu thông tin chuẩn SEO',
      'Thêm ảnh, mô tả chuyên nghiệp',
      'Setup giờ mở cửa, dịch vụ',
      'Tích hợp Google Maps',
      'Hướng dẫn quản lý'
    ],
    price: '2.000.000đ',
    duration: '3-5 ngày'
  },
  {
    id: 3,
    title: 'Tăng Đánh Giá Google Map',
    description: 'Dịch vụ tăng review 5 sao cho Google Maps, nâng cao uy tín doanh nghiệp.',
    features: [
      'Đánh giá 5 sao có nội dung',
      'Tài khoản Google thật',
      'Đánh giá có ảnh (option)',
      'Tốc độ an toàn, tự nhiên',
      'Cam kết không bị xóa',
      'Bảo hành 60 ngày'
    ],
    price: '50.000đ/review',
    duration: '1-7 ngày'
  },
  {
    id: 4,
    title: 'Tối Ưu Local SEO',
    description: 'Dịch vụ SEO địa phương, giúp doanh nghiệp xếp hạng cao trên Google Maps.',
    features: [
      'Audit và phân tích hiện trạng',
      'Tối ưu Google Business Profile',
      'Xây dựng citations NAP',
      'Chiến lược review management',
      'Tối ưu on-page local',
      'Báo cáo ranking hàng tháng'
    ],
    price: '5.000.000đ/tháng',
    duration: 'Theo tháng'
  },
  {
    id: 5,
    title: 'Xây Group Facebook',
    description: 'Xây dựng và phát triển Group Facebook cộng đồng cho thương hiệu.',
    features: [
      'Tạo Group với setup chuyên nghiệp',
      'Chiến lược nội dung group',
      'Kéo thành viên target',
      'Tạo tương tác tự nhiên',
      'Nuôi group organic',
      'Báo cáo tăng trưởng'
    ],
    price: '10.000.000đ',
    duration: '1-2 tháng'
  },
  {
    id: 6,
    title: 'Marketing TikTok & Instagram',
    description: 'Dịch vụ tăng follow, like, view cho TikTok và Instagram.',
    features: [
      'Tăng followers thật',
      'Tăng like, comment, share',
      'Tăng views video',
      'Seeding tự nhiên',
      'Tài khoản an toàn',
      'Cam kết chất lượng'
    ],
    price: 'Liên hệ',
    duration: '1-7 ngày',
    popular: true
  }
];

const process = [
  { step: 1, title: 'Tiếp nhận yêu cầu', desc: 'Tư vấn và xác nhận chi tiết dịch vụ' },
  { step: 2, title: 'Báo giá', desc: 'Gửi báo giá chi tiết và timeline' },
  { step: 3, title: 'Thanh toán', desc: 'Xác nhận và thanh toán theo quy định' },
  { step: 4, title: 'Triển khai & Bàn giao', desc: 'Thực hiện và bàn giao kết quả' }
];

const OtherServicesPage = () => {
  return (
    <>
      <Helmet>
        <title>Dịch Vụ Marketing Khác - ViSocial</title>
        <meta name="description" content="Các dịch vụ Marketing bổ sung: Seeding livestream, Google Maps, Local SEO, TikTok, Instagram. Giải pháp toàn diện cho doanh nghiệp." />
      </Helmet>

      <PageHeader 
        title="Dịch Vụ Marketing Khác" 
        subtitle="Giải pháp Marketing đa kênh, tối ưu hiện diện online" 
      />

      <section className={styles.servicePage}>
        <div className={styles.container}>
          {/* Intro */}
          <div className={styles.intro}>
            <div className={styles.introContent}>
              <h2>Mở Rộng Kênh Marketing</h2>
              <p>
                Ngoài Facebook và Zalo, còn nhiều kênh marketing hiệu quả khác giúp 
                doanh nghiệp mở rộng tiếp cận và tăng uy tín thương hiệu.
              </p>
              <ul className={styles.benefitList}>
                <li>✓ Google Maps - Tìm kiếm địa phương</li>
                <li>✓ TikTok - Nền tảng video hot nhất</li>
                <li>✓ Instagram - Visual marketing</li>
                <li>✓ Livestream - Bán hàng trực tiếp</li>
              </ul>
            </div>
            <div className={styles.introImage}>
              <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop" alt="Marketing Services" />
            </div>
          </div>

          {/* Services */}
          <div className={styles.servicesSection}>
            <h2>Các Dịch Vụ</h2>
            <div className={styles.servicesGrid}>
              {otherServices.map((service, index) => (
                <motion.div
                  key={service.id}
                  className={`${styles.serviceCard} ${service.popular ? styles.popular : ''}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  {service.popular && <span className={styles.popularBadge}>Hot</span>}
                  <h3>{service.title}</h3>
                  <p className={styles.serviceDesc}>{service.description}</p>
                  
                  <div className={styles.priceBox}>
                    <span className={styles.price}>{service.price}</span>
                    <span className={styles.duration}>{service.duration}</span>
                  </div>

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

                  <Button 
                    variant={service.popular ? 'primary' : 'outline'} 
                    fullWidth
                  >
                    Đăng ký tư vấn
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Process */}
          <div className={styles.processSection}>
            <h2>Quy Trình Làm Việc</h2>
            <div className={styles.processGrid}>
              {process.map((item, index) => (
                <motion.div
                  key={item.step}
                  className={styles.processItem}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                >
                  <div className={styles.processStep}>{item.step}</div>
                  <div className={styles.processContent}>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div className={styles.faqSection}>
            <h2>Câu Hỏi Thường Gặp</h2>
            <div className={styles.faqList}>
              <details className={styles.faqItem}>
                <summary>Dịch vụ có an toàn không?</summary>
                <p>Tất cả dịch vụ đều sử dụng phương pháp an toàn, tuân thủ chính sách của các nền tảng. Chúng tôi cam kết bảo mật thông tin khách hàng.</p>
              </details>
              <details className={styles.faqItem}>
                <summary>Có hoàn tiền nếu không hài lòng?</summary>
                <p>Chúng tôi có chính sách hoàn tiền trong trường hợp không đạt cam kết. Chi tiết sẽ được ghi rõ trong hợp đồng dịch vụ.</p>
              </details>
              <details className={styles.faqItem}>
                <summary>Thời gian hoàn thành mất bao lâu?</summary>
                <p>Tùy thuộc vào từng dịch vụ, thông thường từ 1-7 ngày cho dịch vụ đơn lẻ, và 1-2 tháng cho các gói lớn.</p>
              </details>
              <details className={styles.faqItem}>
                <summary>Có hỗ trợ sau khi hoàn thành không?</summary>
                <p>Có, chúng tôi hỗ trợ sau bán hàng và có chính sách bảo hành cho từng loại dịch vụ cụ thể.</p>
              </details>
            </div>
          </div>

          {/* CTA */}
          <div className={styles.cta}>
            <h2>Cần dịch vụ Marketing khác?</h2>
            <p>Liên hệ với chúng tôi để nhận tư vấn giải pháp phù hợp nhất</p>
            <div className={styles.ctaButtons}>
              <Link to="/#contact" className={styles.ctaBtn}>
                Đăng ký tư vấn miễn phí
              </Link>
              <Link to="/services" className={styles.ctaBtnOutline}>
                Xem tất cả dịch vụ
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default OtherServicesPage;
