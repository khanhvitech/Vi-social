import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/layout/PageHeader';
import { Button } from '../../components/ui';
import styles from './ServiceDetailPage.module.css';

const zaloServices = [
  {
    id: 1,
    title: 'Marketing Nhóm Zalo Full 1000 TV',
    description: 'Xây dựng nhóm Zalo đầy đủ 1000 thành viên chất lượng, đúng target khách hàng.',
    features: [
      'Tạo nhóm với tên và mô tả tối ưu',
      'Kéo 1000 thành viên target',
      'Thành viên thật, active',
      'Lọc theo độ tuổi, giới tính, vùng miền',
      'Setup nội quy và bot quản lý',
      'Hướng dẫn vận hành nhóm'
    ],
    price: '5.000.000đ/nhóm',
    duration: '7-10 ngày',
    popular: true
  },
  {
    id: 2,
    title: 'Chăm Sóc Nhóm Zalo Tương Tác',
    description: 'Dịch vụ quản lý và nuôi nhóm Zalo, tăng tương tác và giữ chân thành viên.',
    features: [
      'Đăng bài chăm nhóm hàng ngày',
      'Tạo chủ đề thảo luận',
      'Minigame, quiz tương tác',
      'Seeding tự nhiên',
      'Xử lý thành viên rác, spam',
      'Báo cáo tương tác tuần'
    ],
    price: '3.000.000đ/tháng',
    duration: 'Theo tháng'
  },
  {
    id: 3,
    title: 'Kéo Thành Viên Chất Lượng Cao',
    description: 'Dịch vụ thêm thành viên vào nhóm Zalo có sẵn, đảm bảo chất lượng.',
    features: [
      'Thành viên thật 100%',
      'Lọc theo tiêu chí cụ thể',
      'Tốc độ tùy chỉnh an toàn',
      'Không bị khóa nhóm',
      'Cam kết số lượng',
      'Bảo hành 30 ngày'
    ],
    price: '50.000đ/100 TV',
    duration: '1-3 ngày'
  },
  {
    id: 4,
    title: 'Zalo OA Marketing',
    description: 'Xây dựng và phát triển Zalo Official Account chuyên nghiệp cho doanh nghiệp.',
    features: [
      'Tạo và xác minh Zalo OA',
      'Thiết kế giao diện chuyên nghiệp',
      'Setup chatbot tự động',
      'Tích hợp CRM',
      'Chiến lược broadcast',
      'Đào tạo vận hành'
    ],
    price: '10.000.000đ',
    duration: '1-2 tuần'
  },
  {
    id: 5,
    title: 'Zalo Ads Chuyên Sâu',
    description: 'Dịch vụ chạy quảng cáo Zalo Ads hiệu quả, tối ưu chi phí.',
    features: [
      'Phân tích và lên chiến lược',
      'Thiết kế creative ads',
      'Setup và chạy campaign',
      'Tối ưu A/B testing',
      'Báo cáo realtime',
      'Tư vấn ngân sách'
    ],
    price: '15% phí quản lý',
    duration: 'Theo tháng'
  },
  {
    id: 6,
    title: 'Combo Zalo Marketing',
    description: 'Gói combo đầy đủ các dịch vụ Zalo Marketing cho doanh nghiệp.',
    features: [
      '3 nhóm Zalo full 1000 TV',
      'Chăm sóc 3 nhóm trong 1 tháng',
      'Setup Zalo OA cơ bản',
      'Tư vấn chiến lược Zalo',
      'Đào tạo team vận hành',
      'Support 24/7'
    ],
    price: '25.000.000đ',
    duration: '1 tháng',
    popular: true
  }
];

const process = [
  { step: 1, title: 'Khảo sát nhu cầu', desc: 'Tìm hiểu sản phẩm, đối tượng khách hàng mục tiêu' },
  { step: 2, title: 'Lên chiến lược', desc: 'Đề xuất gói dịch vụ và kế hoạch triển khai' },
  { step: 3, title: 'Triển khai', desc: 'Thực hiện theo timeline đã cam kết' },
  { step: 4, title: 'Bàn giao & Support', desc: 'Bàn giao kết quả, hướng dẫn và hỗ trợ' }
];

const ZaloServicePage = () => {
  return (
    <>
      <Helmet>
        <title>Dịch Vụ Zalo Marketing - ViSocial</title>
        <meta name="description" content="Dịch vụ Zalo Marketing chuyên nghiệp: Xây nhóm Zalo, chăm sóc group, Zalo OA, Zalo Ads. Giải pháp tiếp cận 70 triệu người dùng Zalo." />
      </Helmet>

      <PageHeader 
        title="Dịch Vụ Zalo Marketing" 
        subtitle="Giải pháp tiếp cận 70+ triệu người dùng Zalo Việt Nam" 
      />

      <section className={styles.servicePage}>
        <div className={styles.container}>
          {/* Intro */}
          <div className={styles.intro}>
            <div className={styles.introContent}>
              <h2>Sức Mạnh Của Zalo Marketing</h2>
              <p>
                Zalo là nền tảng nhắn tin số 1 Việt Nam với 70+ triệu người dùng. 
                Zalo Marketing giúp bạn tiếp cận khách hàng trực tiếp, tạo cộng đồng và xây dựng lòng tin.
              </p>
              <ul className={styles.benefitList}>
                <li>✓ 70+ triệu người dùng Việt Nam</li>
                <li>✓ Tỷ lệ mở tin nhắn 90%+</li>
                <li>✓ Tương tác trực tiếp, cá nhân hóa</li>
                <li>✓ Chi phí thấp, hiệu quả cao</li>
              </ul>
            </div>
            <div className={styles.introImage}>
              <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&h=400&fit=crop" alt="Zalo Marketing" />
            </div>
          </div>

          {/* Services */}
          <div className={styles.servicesSection}>
            <h2>Các Gói Dịch Vụ Zalo</h2>
            <div className={styles.servicesGrid}>
              {zaloServices.map((service, index) => (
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
                <summary>Nhóm Zalo có bị khóa không?</summary>
                <p>Chúng tôi sử dụng phương pháp kéo thành viên an toàn, tuân thủ chính sách Zalo. Tỷ lệ bị khóa rất thấp, và chúng tôi có policy bảo hành trong trường hợp này.</p>
              </details>
              <details className={styles.faqItem}>
                <summary>Thành viên có active không?</summary>
                <p>100% thành viên là tài khoản thật, active. Chúng tôi lọc theo tiêu chí bạn yêu cầu để đảm bảo chất lượng.</p>
              </details>
              <details className={styles.faqItem}>
                <summary>Có được chọn vùng miền không?</summary>
                <p>Có, bạn có thể yêu cầu lọc theo vùng miền, độ tuổi, giới tính. Chi phí có thể tăng thêm tùy mức độ filter.</p>
              </details>
              <details className={styles.faqItem}>
                <summary>Bảo hành như thế nào?</summary>
                <p>Bảo hành 30 ngày cho dịch vụ kéo thành viên. Thành viên out sẽ được bù miễn phí trong thời gian bảo hành.</p>
              </details>
            </div>
          </div>

          {/* CTA */}
          <div className={styles.cta}>
            <h2>Bắt đầu xây dựng kênh Zalo Marketing</h2>
            <p>Đăng ký tư vấn miễn phí để nhận báo giá và chiến lược phù hợp</p>
            <div className={styles.ctaButtons}>
              <Link to="/#contact" className={styles.ctaBtn}>
                Đăng ký tư vấn miễn phí
              </Link>
              <Link to="/services" className={styles.ctaBtnOutline}>
                Xem các dịch vụ khác
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ZaloServicePage;
