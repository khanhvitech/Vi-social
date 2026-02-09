import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/layout/PageHeader';
import { Button } from '../../components/ui';
import styles from './ServiceDetailPage.module.css';

const facebookServices = [
  {
    id: 1,
    title: 'Tạo Fanpage Chuẩn SEO',
    description: 'Thiết kế và tối ưu Fanpage chuyên nghiệp, chuẩn SEO, tăng khả năng hiển thị và tiếp cận khách hàng.',
    features: [
      'Thiết kế cover và avatar chuyên nghiệp',
      'Tối ưu thông tin Fanpage chuẩn SEO',
      'Cài đặt CTA button hiệu quả',
      'Thiết lập tab và menu điều hướng',
      'Tích hợp chatbot tự động',
      'Hướng dẫn quản lý cơ bản'
    ],
    price: '2.000.000đ',
    duration: '3-5 ngày'
  },
  {
    id: 2,
    title: 'Xây Fanpage Triệu View Reels',
    description: 'Chiến lược xây dựng Fanpage với video Reels đạt triệu view, tăng reach và tương tác tự nhiên.',
    features: [
      'Nghiên cứu trend và đề xuất nội dung',
      'Sản xuất 20-30 video Reels/tháng',
      'Tối ưu video theo thuật toán',
      'Đăng bài theo khung giờ vàng',
      'Tương tác và nuôi page',
      'Báo cáo và tối ưu hàng tuần'
    ],
    price: '15.000.000đ/tháng',
    duration: 'Theo tháng',
    popular: true
  },
  {
    id: 3,
    title: 'Chăm Sóc Fanpage Chuyên Nghiệp',
    description: 'Dịch vụ quản lý và chăm sóc Fanpage toàn diện, giúp bạn tập trung vào kinh doanh.',
    features: [
      'Lên kế hoạch content hàng tháng',
      'Thiết kế 20-30 bài post/tháng',
      'Viết caption thu hút tương tác',
      'Đăng bài và lên lịch tự động',
      'Trả lời comment và inbox',
      'Báo cáo hiệu quả định kỳ'
    ],
    price: '8.000.000đ/tháng',
    duration: 'Theo tháng'
  },
  {
    id: 4,
    title: 'Hệ Thống Fanpage Vệ Tinh',
    description: 'Xây dựng hệ thống Fanpage vệ tinh để đẩy traffic về page chính, tăng độ phủ thương hiệu.',
    features: [
      'Tạo và setup 5-10 page vệ tinh',
      'Chiến lược nội dung cho từng page',
      'Liên kết và điều hướng traffic',
      'Nuôi page tự nhiên, an toàn',
      'Tối ưu theo thuật toán',
      'Báo cáo và điều chỉnh'
    ],
    price: '20.000.000đ',
    duration: '1-2 tháng'
  },
  {
    id: 5,
    title: 'Seeding & Đánh Giá Fanpage',
    description: 'Dịch vụ seeding, tăng tương tác và đánh giá 5 sao cho Fanpage.',
    features: [
      'Seeding bài viết tự nhiên',
      'Tăng like, comment, share',
      'Đánh giá 5 sao có nội dung',
      'Tài khoản thật, an toàn',
      'Tốc độ tùy chỉnh',
      'Cam kết chất lượng'
    ],
    price: 'Từ 500.000đ',
    duration: '1-3 ngày'
  },
  {
    id: 6,
    title: 'Lên Tích Xanh Facebook',
    description: 'Hỗ trợ xác minh và lên tích xanh Facebook cho cá nhân và doanh nghiệp.',
    features: [
      'Tư vấn điều kiện đủ tích xanh',
      'Xây dựng profile/page chuẩn',
      'Chuẩn bị hồ sơ xác minh',
      'Hỗ trợ submit và theo dõi',
      'Tỷ lệ thành công cao',
      'Bảo hành kết quả'
    ],
    price: 'Liên hệ',
    duration: '2-4 tuần'
  }
];

const process = [
  { step: 1, title: 'Tư vấn & Phân tích', desc: 'Tìm hiểu nhu cầu, phân tích đối thủ và thị trường' },
  { step: 2, title: 'Đề xuất chiến lược', desc: 'Lên kế hoạch và chiến lược phù hợp với mục tiêu' },
  { step: 3, title: 'Triển khai', desc: 'Thực hiện theo kế hoạch đã thống nhất' },
  { step: 4, title: 'Báo cáo & Tối ưu', desc: 'Đo lường, báo cáo và tối ưu liên tục' }
];

const FacebookServicePage = () => {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <>
      <Helmet>
        <title>Dịch Vụ Facebook Marketing - ViSocial</title>
        <meta name="description" content="Dịch vụ Facebook Marketing chuyên nghiệp: Xây Fanpage triệu view, quản lý page, seeding, lên tích xanh. Đồng hành cùng 300+ doanh nghiệp." />
      </Helmet>

      <PageHeader 
        title="Dịch Vụ Facebook Marketing" 
        subtitle="Giải pháp Facebook Marketing toàn diện cho doanh nghiệp" 
      />

      <section className={styles.servicePage}>
        <div className={styles.container}>
          {/* Intro */}
          <div className={styles.intro}>
            <div className={styles.introContent}>
              <h2>Tại Sao Chọn Facebook Marketing?</h2>
              <p>
                Facebook vẫn là nền tảng social media lớn nhất Việt Nam với hơn 70 triệu người dùng. 
                Đây là kênh marketing không thể bỏ qua để tiếp cận khách hàng tiềm năng.
              </p>
              <ul className={styles.benefitList}>
                <li>✓ Tiếp cận 70+ triệu người dùng Việt Nam</li>
                <li>✓ Chi phí quảng cáo tối ưu</li>
                <li>✓ Targeting chính xác đối tượng</li>
                <li>✓ Tương tác trực tiếp với khách hàng</li>
              </ul>
            </div>
            <div className={styles.introImage}>
              <img src="https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=600&h=400&fit=crop" alt="Facebook Marketing" />
            </div>
          </div>

          {/* Services */}
          <div className={styles.servicesSection}>
            <h2>Các Gói Dịch Vụ</h2>
            <div className={styles.servicesGrid}>
              {facebookServices.map((service, index) => (
                <motion.div
                  key={service.id}
                  className={`${styles.serviceCard} ${service.popular ? styles.popular : ''}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  {service.popular && <span className={styles.popularBadge}>Phổ biến</span>}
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
                    onClick={() => setSelectedService(service)}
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
                <summary>Mất bao lâu để thấy kết quả?</summary>
                <p>Tùy thuộc vào gói dịch vụ, thông thường bạn sẽ thấy kết quả ban đầu sau 2-4 tuần. Với dịch vụ xây page triệu view, cần 1-3 tháng để đạt kết quả ổn định.</p>
              </details>
              <details className={styles.faqItem}>
                <summary>Có cam kết kết quả không?</summary>
                <p>Chúng tôi cam kết về chất lượng dịch vụ và các chỉ số cụ thể tùy theo gói. Mọi cam kết được ghi rõ trong hợp đồng.</p>
              </details>
              <details className={styles.faqItem}>
                <summary>Có thể hủy dịch vụ giữa chừng không?</summary>
                <p>Có thể, tuy nhiên bạn cần báo trước 7 ngày. Chi phí sẽ được tính theo thời gian thực tế sử dụng.</p>
              </details>
              <details className={styles.faqItem}>
                <summary>Fanpage có bị khóa không?</summary>
                <p>Chúng tôi tuân thủ chính sách của Facebook, sử dụng các phương pháp white-hat an toàn. Tỷ lệ rủi ro rất thấp.</p>
              </details>
            </div>
          </div>

          {/* CTA */}
          <div className={styles.cta}>
            <h2>Sẵn sàng phát triển Facebook Marketing?</h2>
            <p>Đăng ký tư vấn miễn phí để nhận phân tích và đề xuất chiến lược phù hợp</p>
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

export default FacebookServicePage;
