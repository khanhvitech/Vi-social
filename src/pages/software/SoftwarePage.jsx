import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import PageHeader from '../../components/layout/PageHeader';
import styles from './SoftwarePage.module.css';

const SoftwarePage = () => {
  const { category: urlCategory } = useParams();
  const [activeCategory, setActiveCategory] = useState(urlCategory || 'all');

  useEffect(() => {
    if (urlCategory) {
      setActiveCategory(urlCategory);
    }
  }, [urlCategory]);

  const categories = [
    { id: 'all', label: 'Tất cả', icon: '📦' },
    { id: 'facebook', label: 'Facebook', icon: '👥' },
    { id: 'zalo', label: 'Zalo', icon: '💬' },
    { id: 'tiktok', label: 'TikTok', icon: '🎵' },
    { id: 'youtube', label: 'Youtube', icon: '📺' },
    { id: 'automation', label: 'Tự động hóa', icon: '🤖' }
  ];

  const softwareList = [
    {
      id: 1,
      name: 'ViSocial Facebook Pro',
      category: 'facebook',
      icon: '👥',
      description: 'Phần mềm quản lý Fanpage chuyên nghiệp, đăng bài hàng loạt, lên lịch tự động',
      features: [
        'Đăng bài lên nhiều Fanpage cùng lúc',
        'Lên lịch đăng bài tự động',
        'Quản lý comment, inbox tập trung',
        'Thống kê báo cáo chi tiết',
        'Auto reply tin nhắn thông minh'
      ],
      price: '500.000',
      originalPrice: '800.000',
      period: '/tháng',
      popular: true,
      badge: 'Best Seller',
      color: '#1877F2'
    },
    {
      id: 2,
      name: 'ViSocial Zalo Marketing',
      category: 'zalo',
      icon: '💬',
      description: 'Công cụ marketing Zalo OA mạnh mẽ, gửi tin nhắn hàng loạt, quản lý khách hàng',
      features: [
        'Gửi tin nhắn broadcast đến followers',
        'Phân loại khách hàng tự động',
        'Chatbot AI thông minh',
        'Tích hợp CRM quản lý',
        'Báo cáo tương tác chi tiết'
      ],
      price: '450.000',
      originalPrice: '700.000',
      period: '/tháng',
      popular: false,
      badge: 'Mới',
      color: '#0068FF'
    },
    {
      id: 3,
      name: 'ViSocial TikTok Manager',
      category: 'tiktok',
      icon: '🎵',
      description: 'Quản lý nhiều tài khoản TikTok, đăng video hàng loạt, tracking analytics',
      features: [
        'Upload video lên nhiều tài khoản',
        'Lên lịch đăng video tự động',
        'Phân tích hashtag trending',
        'Theo dõi đối thủ cạnh tranh',
        'Báo cáo growth chi tiết'
      ],
      price: '600.000',
      originalPrice: '900.000',
      period: '/tháng',
      popular: true,
      badge: 'Hot',
      color: '#000000'
    },
    {
      id: 4,
      name: 'ViSocial Youtube Studio',
      category: 'youtube',
      icon: '📺',
      description: 'Tối ưu SEO video, quản lý kênh Youtube, tăng view và subscriber',
      features: [
        'Nghiên cứu keyword video',
        'Tối ưu tiêu đề, mô tả, tag',
        'Phân tích đối thủ cạnh tranh',
        'Theo dõi ranking video',
        'Gợi ý nội dung trending'
      ],
      price: '550.000',
      originalPrice: '850.000',
      period: '/tháng',
      popular: false,
      badge: null,
      color: '#FF0000'
    },
    {
      id: 5,
      name: 'ViSocial Auto Post',
      category: 'automation',
      icon: '🤖',
      description: 'Tự động đăng bài lên tất cả nền tảng MXH từ một dashboard duy nhất',
      features: [
        'Hỗ trợ Facebook, Zalo, TikTok, Youtube',
        'Calendar lên lịch trực quan',
        'AI gợi ý thời gian đăng tốt nhất',
        'Template bài đăng sẵn có',
        'Tự động resize hình ảnh/video'
      ],
      price: '800.000',
      originalPrice: '1.200.000',
      period: '/tháng',
      popular: true,
      badge: 'All-in-One',
      color: '#e15732'
    },
    {
      id: 6,
      name: 'ViSocial Lead Generator',
      category: 'automation',
      icon: '🎯',
      description: 'Thu thập và quản lý lead từ các nền tảng MXH, tự động phân loại tiềm năng',
      features: [
        'Quét data từ group Facebook',
        'Export danh sách khách hàng',
        'Tích hợp CRM/Email marketing',
        'Lọc và phân loại lead thông minh',
        'Theo dõi hành trình khách hàng'
      ],
      price: '700.000',
      originalPrice: '1.000.000',
      period: '/tháng',
      popular: false,
      badge: null,
      color: '#10B981'
    },
    {
      id: 7,
      name: 'ViSocial Comment Manager',
      category: 'facebook',
      icon: '💬',
      description: 'Quản lý comment trên Fanpage, tự động ẩn/xóa comment spam, reply nhanh',
      features: [
        'Auto hide comment chứa số điện thoại',
        'Lọc và ẩn comment tiêu cực',
        'Reply comment bằng template',
        'Thống kê sentiment comment',
        'Thông báo realtime comment mới'
      ],
      price: '350.000',
      originalPrice: '500.000',
      period: '/tháng',
      popular: false,
      badge: null,
      color: '#1877F2'
    },
    {
      id: 8,
      name: 'ViSocial Analytics',
      category: 'automation',
      icon: '📊',
      description: 'Dashboard phân tích tổng hợp tất cả kênh MXH, báo cáo tự động hàng tuần',
      features: [
        'Dashboard tổng hợp đa nền tảng',
        'Báo cáo tự động gửi email',
        'So sánh hiệu quả các kênh',
        'Phân tích đối thủ cạnh tranh',
        'Export báo cáo PDF/Excel'
      ],
      price: '450.000',
      originalPrice: '650.000',
      period: '/tháng',
      popular: false,
      badge: 'Mới',
      color: '#8B5CF6'
    }
  ];

  const filteredSoftware = activeCategory === 'all' 
    ? softwareList 
    : softwareList.filter(s => s.category === activeCategory);

  const features = [
    {
      icon: '🚀',
      title: 'Hiệu suất cao',
      description: 'Xử lý hàng nghìn tác vụ mỗi ngày mà không giảm tốc độ'
    },
    {
      icon: '🔒',
      title: 'Bảo mật tuyệt đối',
      description: 'Mã hóa dữ liệu, không lưu trữ mật khẩu, tuân thủ GDPR'
    },
    {
      icon: '🎯',
      title: 'Dễ sử dụng',
      description: 'Giao diện thân thiện, hướng dẫn chi tiết từng bước'
    },
    {
      icon: '💬',
      title: 'Hỗ trợ 24/7',
      description: 'Đội ngũ support luôn sẵn sàng hỗ trợ bạn mọi lúc'
    },
    {
      icon: '🔄',
      title: 'Cập nhật liên tục',
      description: 'Tính năng mới được bổ sung hàng tháng theo xu hướng'
    },
    {
      icon: '💰',
      title: 'Giá cả hợp lý',
      description: 'Chi phí tối ưu, ROI cao, phù hợp mọi quy mô doanh nghiệp'
    }
  ];

  const faqs = [
    {
      question: 'Phần mềm có an toàn cho tài khoản MXH không?',
      answer: 'Hoàn toàn an toàn! Chúng tôi sử dụng API chính thức của các nền tảng và tuân thủ nghiêm ngặt các chính sách. Không có rủi ro khóa tài khoản.'
    },
    {
      question: 'Tôi có thể dùng thử trước khi mua không?',
      answer: 'Có! Tất cả phần mềm đều có bản dùng thử 7 ngày miễn phí với đầy đủ tính năng. Bạn có thể trải nghiệm trước khi quyết định mua.'
    },
    {
      question: 'Hỗ trợ kỹ thuật như thế nào?',
      answer: 'Chúng tôi có đội ngũ support 24/7 qua Zalo, Messenger, Hotline. Thời gian phản hồi trung bình dưới 5 phút trong giờ hành chính.'
    },
    {
      question: 'Có thể hủy subscription bất cứ lúc nào không?',
      answer: 'Có! Bạn có thể hủy đăng ký bất cứ lúc nào mà không mất phí. Chúng tôi không ràng buộc hợp đồng dài hạn.'
    }
  ];

  const [openFaq, setOpenFaq] = useState(null);

  return (
    <>
      <Helmet>
        <title>Phần mềm Marketing Social | ViSocial</title>
        <meta name="description" content="Bộ phần mềm marketing mạng xã hội toàn diện - Facebook, Zalo, TikTok, Youtube. Tự động hóa marketing, tiết kiệm thời gian, tăng hiệu quả." />
      </Helmet>

      <PageHeader 
        title="Phần mềm Marketing Social"
        subtitle="Bộ công cụ toàn diện giúp bạn quản lý và phát triển các kênh mạng xã hội hiệu quả"
        backgroundImage="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1920&q=80"
      />

      <main>
        {/* Why Choose Section */}
        <section className={styles.whyChoose}>
          <div className={styles.container}>
            <motion.div 
              className={styles.sectionHeader}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className={styles.badge}>✨ Tại sao chọn chúng tôi</span>
              <h2>Giải pháp Marketing <span className={styles.gradientText}>toàn diện</span></h2>
              <p>Tiết kiệm thời gian, tối ưu chi phí, tăng trưởng bền vững</p>
            </motion.div>

            <div className={styles.featuresGrid}>
              {features.map((feature, index) => (
                <motion.div 
                  key={index}
                  className={styles.featureCard}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className={styles.featureIcon}>{feature.icon}</div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Software List Section */}
        <section className={styles.softwareSection}>
          <div className={styles.container}>
            <motion.div 
              className={styles.sectionHeader}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className={styles.badge}>🛠️ Sản phẩm của chúng tôi</span>
              <h2>Bộ phần mềm <span className={styles.gradientText}>Marketing Social</span></h2>
              <p>Chọn phần mềm phù hợp với nhu cầu kinh doanh của bạn</p>
            </motion.div>

            {/* Category Filter */}
            <div className={styles.categoryFilter}>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className={`${styles.categoryBtn} ${activeCategory === cat.id ? styles.active : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  <span className={styles.catIcon}>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>

            {/* Software Grid */}
            <div className={styles.softwareGrid}>
              {filteredSoftware.map((software, index) => (
                <motion.div 
                  key={software.id}
                  className={styles.softwareCard}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  style={{ '--card-color': software.color }}
                >
                  {software.badge && (
                    <span className={`${styles.cardBadge} ${software.popular ? styles.popular : ''}`}>
                      {software.badge}
                    </span>
                  )}
                  
                  <div className={styles.cardHeader}>
                    <div className={styles.cardIcon}>{software.icon}</div>
                    <h3>{software.name}</h3>
                    <p>{software.description}</p>
                  </div>

                  <ul className={styles.featureList}>
                    {software.features.map((feature, idx) => (
                      <li key={idx}>
                        <span className={styles.checkIcon}>✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className={styles.cardFooter}>
                    <div className={styles.pricing}>
                      <span className={styles.originalPrice}>{software.originalPrice}đ</span>
                      <span className={styles.currentPrice}>{software.price}đ</span>
                      <span className={styles.period}>{software.period}</span>
                    </div>
                    <div className={styles.cardActions}>
                      <Link to={`/software/${software.id}`} className={styles.btnOutline}>
                        Chi tiết
                      </Link>
                      <button className={styles.btnPrimary}>
                        Dùng thử
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Bundle Section */}
        <section className={styles.bundleSection}>
          <div className={styles.container}>
            <motion.div 
              className={styles.bundleCard}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className={styles.bundleContent}>
                <span className={styles.bundleBadge}>🎁 Combo tiết kiệm</span>
                <h2>Trọn bộ ViSocial Suite</h2>
                <p>Mua combo trọn bộ 8 phần mềm với giá ưu đãi đặc biệt, tiết kiệm đến 60%</p>
                
                <ul className={styles.bundleFeatures}>
                  <li>✅ Truy cập tất cả 8 phần mềm</li>
                  <li>✅ Hỗ trợ VIP 24/7</li>
                  <li>✅ Training 1-1 miễn phí</li>
                  <li>✅ Cập nhật tính năng mới miễn phí</li>
                </ul>

                <div className={styles.bundlePricing}>
                  <span className={styles.bundleOriginal}>4.400.000đ</span>
                  <span className={styles.bundlePrice}>1.990.000đ</span>
                  <span className={styles.bundlePeriod}>/tháng</span>
                </div>

                <button className={styles.bundleBtn}>
                  Đăng ký ngay - Tiết kiệm 2.4 triệu
                </button>
              </div>

              <div className={styles.bundleVisual}>
                <div className={styles.bundleIcons}>
                  <span>👥</span>
                  <span>💬</span>
                  <span>🎵</span>
                  <span>📺</span>
                  <span>🤖</span>
                  <span>🎯</span>
                  <span>📊</span>
                  <span>💬</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className={styles.faqSection}>
          <div className={styles.container}>
            <motion.div 
              className={styles.sectionHeader}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className={styles.badge}>❓ Câu hỏi thường gặp</span>
              <h2>Giải đáp <span className={styles.gradientText}>thắc mắc</span></h2>
            </motion.div>

            <div className={styles.faqList}>
              {faqs.map((faq, index) => (
                <motion.div 
                  key={index}
                  className={`${styles.faqItem} ${openFaq === index ? styles.open : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <button 
                    className={styles.faqQuestion}
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  >
                    <span>{faq.question}</span>
                    <span className={styles.faqIcon}>{openFaq === index ? '−' : '+'}</span>
                  </button>
                  <div className={styles.faqAnswer}>
                    <p>{faq.answer}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className={styles.ctaSection}>
          <div className={styles.container}>
            <motion.div 
              className={styles.ctaContent}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2>Bắt đầu dùng thử <span>miễn phí</span> ngay hôm nay!</h2>
              <p>7 ngày trải nghiệm đầy đủ tính năng, không cần thẻ tín dụng</p>
              <div className={styles.ctaButtons}>
                <button className={styles.ctaPrimary}>
                  🚀 Dùng thử miễn phí
                </button>
                <Link to="/contact" className={styles.ctaSecondary}>
                  📞 Liên hệ tư vấn
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
};

export default SoftwarePage;
