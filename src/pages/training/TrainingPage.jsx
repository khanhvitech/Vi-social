import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import PageHeader from '../../components/layout/PageHeader';
import styles from './TrainingPage.module.css';

const TrainingPage = () => {
  const [activeTab, setActiveTab] = useState('all');

  const courses = [
    {
      id: 'reel-trieu-view',
      title: 'Đào tạo Reel Triệu View',
      subtitle: 'Bí quyết tạo Reel viral trên Facebook & Instagram',
      icon: '🎬',
      image: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=600&q=80',
      category: 'video',
      level: 'Cơ bản - Nâng cao',
      duration: '8 buổi (24 giờ)',
      students: '2,500+',
      rating: 4.9,
      price: '3.500.000',
      originalPrice: '5.000.000',
      features: [
        'Hiểu thuật toán Reel Facebook/Instagram',
        'Kỹ thuật quay video chuyên nghiệp bằng điện thoại',
        'Edit video trending với CapCut, VN',
        'Chiến lược content viral',
        'Tối ưu hashtag & âm thanh trending'
      ],
      badge: 'Best Seller',
      color: '#E1306C'
    },
    {
      id: 'facebook-ads',
      title: 'Đào tạo Ads Facebook',
      subtitle: 'Chạy quảng cáo Facebook từ A-Z, tối ưu chi phí',
      icon: '📈',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
      category: 'ads',
      level: 'Trung bình - Nâng cao',
      duration: '12 buổi (36 giờ)',
      students: '3,800+',
      rating: 4.8,
      price: '5.500.000',
      originalPrice: '8.000.000',
      features: [
        'Thiết lập Business Manager chuyên nghiệp',
        'Tạo chiến dịch quảng cáo hiệu quả',
        'Targeting đúng khách hàng tiềm năng',
        'Tối ưu chi phí, tăng ROAS',
        'Phân tích báo cáo & scale chiến dịch'
      ],
      badge: 'Hot',
      color: '#1877F2'
    },
    {
      id: 'page-ve-tinh',
      title: 'Xây dựng Page Vệ Tinh',
      subtitle: 'Hệ thống Page vệ tinh để bảo vệ và mở rộng kinh doanh',
      icon: '🛸',
      image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=600&q=80',
      category: 'strategy',
      level: 'Nâng cao',
      duration: '6 buổi (18 giờ)',
      students: '1,200+',
      rating: 4.7,
      price: '4.000.000',
      originalPrice: '6.000.000',
      features: [
        'Chiến lược xây dựng hệ thống Page',
        'Tạo content đa dạng cho từng Page',
        'Liên kết và điều hướng traffic',
        'Bảo vệ kinh doanh khi Page chính gặp sự cố',
        'Tối ưu reach và engagement'
      ],
      badge: null,
      color: '#8B5CF6'
    },
    {
      id: 'tiktok-marketing',
      title: 'TikTok Marketing Master',
      subtitle: 'Chinh phục TikTok từ 0 đến triệu follower',
      icon: '🎵',
      image: 'https://images.unsplash.com/photo-1596558450268-9c27524ba856?auto=format&fit=crop&w=600&q=80',
      category: 'video',
      level: 'Cơ bản - Nâng cao',
      duration: '10 buổi (30 giờ)',
      students: '1,800+',
      rating: 4.9,
      price: '4.500.000',
      originalPrice: '7.000.000',
      features: [
        'Hiểu thuật toán TikTok For You',
        'Tạo content viral, trending',
        'Kỹ thuật hook đầu video',
        'Monetization và affiliate',
        'TikTok Shop từ A-Z'
      ],
      badge: 'Mới',
      color: '#000000'
    },
    {
      id: 'zalo-oa',
      title: 'Zalo OA Chuyên Nghiệp',
      subtitle: 'Xây dựng và phát triển Zalo Official Account',
      icon: '💬',
      image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=600&q=80',
      category: 'strategy',
      level: 'Cơ bản - Trung bình',
      duration: '6 buổi (18 giờ)',
      students: '950+',
      rating: 4.6,
      price: '3.000.000',
      originalPrice: '4.500.000',
      features: [
        'Thiết lập Zalo OA chuyên nghiệp',
        'Xây dựng mini app Zalo',
        'Chatbot tự động trả lời',
        'Chiến lược tăng follower',
        'Broadcast marketing hiệu quả'
      ],
      badge: null,
      color: '#0068FF'
    },
    {
      id: 'content-marketing',
      title: 'Content Marketing Pro',
      subtitle: 'Nghệ thuật viết content bán hàng đỉnh cao',
      icon: '✍️',
      image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=600&q=80',
      category: 'content',
      level: 'Cơ bản - Nâng cao',
      duration: '8 buổi (24 giờ)',
      students: '2,100+',
      rating: 4.8,
      price: '3.500.000',
      originalPrice: '5.500.000',
      features: [
        'Công thức viết content viral',
        'Storytelling trong marketing',
        'Content cho từng nền tảng MXH',
        'A/B testing content',
        'Content calendar hiệu quả'
      ],
      badge: null,
      color: '#e15732'
    }
  ];

  const categories = [
    { id: 'all', label: 'Tất cả', icon: '📚' },
    { id: 'video', label: 'Video Marketing', icon: '🎬' },
    { id: 'ads', label: 'Quảng cáo', icon: '📈' },
    { id: 'strategy', label: 'Chiến lược', icon: '🎯' },
    { id: 'content', label: 'Content', icon: '✍️' }
  ];

  const filteredCourses = activeTab === 'all' 
    ? courses 
    : courses.filter(c => c.category === activeTab);

  const benefits = [
    {
      icon: '👨‍🏫',
      title: 'Giảng viên thực chiến',
      description: 'Đội ngũ giảng viên có 5+ năm kinh nghiệm, đã quản lý hàng trăm dự án thực tế'
    },
    {
      icon: '💻',
      title: 'Học online & offline',
      description: 'Linh hoạt lựa chọn hình thức học phù hợp với lịch trình của bạn'
    },
    {
      icon: '📋',
      title: 'Bài tập thực hành',
      description: 'Làm việc trực tiếp trên các dự án thực tế, được review và feedback chi tiết'
    },
    {
      icon: '🎓',
      title: 'Chứng chỉ hoàn thành',
      description: 'Nhận chứng chỉ có giá trị khi hoàn thành khóa học'
    },
    {
      icon: '🤝',
      title: 'Hỗ trợ trọn đời',
      description: 'Tham gia cộng đồng học viên, được hỗ trợ và cập nhật kiến thức mới'
    },
    {
      icon: '💰',
      title: 'Cam kết hoàn tiền',
      description: 'Hoàn 100% học phí nếu không hài lòng sau 3 buổi học đầu'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Đào tạo Marketing | ViSocial</title>
        <meta name="description" content="Các khóa đào tạo Marketing chuyên sâu - Facebook Ads, Reel viral, TikTok, Content Marketing. Giảng viên thực chiến, cam kết đầu ra." />
      </Helmet>

      <PageHeader 
        title="Đào tạo Marketing"
        subtitle="Nâng cao kỹ năng với các khóa học chuyên sâu từ chuyên gia thực chiến"
        backgroundImage="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1920&q=80"
      />

      <main>
        {/* Benefits Section */}
        <section className={styles.benefitsSection}>
          <div className={styles.container}>
            <motion.div 
              className={styles.sectionHeader}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className={styles.badge}>🎓 Tại sao học tại ViSocial</span>
              <h2>Cam kết <span className={styles.gradientText}>chất lượng</span> đào tạo</h2>
            </motion.div>

            <div className={styles.benefitsGrid}>
              {benefits.map((benefit, index) => (
                <motion.div 
                  key={index}
                  className={styles.benefitCard}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className={styles.benefitIcon}>{benefit.icon}</div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Courses Section */}
        <section className={styles.coursesSection}>
          <div className={styles.container}>
            <motion.div 
              className={styles.sectionHeader}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className={styles.badge}>📚 Khóa học nổi bật</span>
              <h2>Các khóa đào tạo <span className={styles.gradientText}>chuyên sâu</span></h2>
              <p>Chọn khóa học phù hợp với mục tiêu phát triển của bạn</p>
            </motion.div>

            {/* Category Filter */}
            <div className={styles.categoryFilter}>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className={`${styles.categoryBtn} ${activeTab === cat.id ? styles.active : ''}`}
                  onClick={() => setActiveTab(cat.id)}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>

            {/* Courses Grid */}
            <div className={styles.coursesGrid}>
              {filteredCourses.map((course, index) => (
                <motion.div 
                  key={course.id}
                  className={styles.courseCard}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  style={{ '--card-color': course.color }}
                >
                  <div className={styles.courseImage}>
                    <img src={course.image} alt={course.title} />
                    {course.badge && (
                      <span className={styles.courseBadge}>{course.badge}</span>
                    )}
                    <div className={styles.courseIcon}>{course.icon}</div>
                  </div>

                  <div className={styles.courseContent}>
                    <div className={styles.courseMeta}>
                      <span className={styles.level}>📊 {course.level}</span>
                      <span className={styles.duration}>⏱️ {course.duration}</span>
                    </div>

                    <h3>{course.title}</h3>
                    <p>{course.subtitle}</p>

                    <ul className={styles.courseFeatures}>
                      {course.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx}>✓ {feature}</li>
                      ))}
                    </ul>

                    <div className={styles.courseStats}>
                      <span>👥 {course.students} học viên</span>
                      <span>⭐ {course.rating}/5</span>
                    </div>

                    <div className={styles.courseFooter}>
                      <div className={styles.coursePrice}>
                        <span className={styles.originalPrice}>{course.originalPrice}đ</span>
                        <span className={styles.currentPrice}>{course.price}đ</span>
                      </div>
                      <Link to={`/training/${course.id}`} className={styles.courseBtn}>
                        Xem chi tiết
                      </Link>
                    </div>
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
              className={styles.ctaCard}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className={styles.ctaContent}>
                <h2>Bạn chưa biết chọn khóa nào?</h2>
                <p>Để lại thông tin để được tư vấn miễn phí về lộ trình học phù hợp</p>
                <div className={styles.ctaButtons}>
                  <Link to="/contact" className={styles.ctaPrimary}>
                    📞 Tư vấn miễn phí
                  </Link>
                  <a href="tel:0987654321" className={styles.ctaSecondary}>
                    Hotline: 0987 654 321
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
};

export default TrainingPage;
