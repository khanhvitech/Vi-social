import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import PageHeader from '../../components/layout/PageHeader';
import styles from './TrainingDetailPage.module.css';

const TrainingDetailPage = () => {
  const { slug } = useParams();

  const coursesData = {
    'reel-trieu-view': {
      title: 'Đào tạo Reel Triệu View',
      subtitle: 'Bí quyết tạo Reel viral trên Facebook & Instagram',
      icon: '🎬',
      image: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=1920&q=80',
      level: 'Cơ bản - Nâng cao',
      duration: '8 buổi (24 giờ)',
      students: '2,500+',
      rating: 4.9,
      price: '3.500.000',
      originalPrice: '5.000.000',
      description: 'Khóa học giúp bạn nắm vững thuật toán Reel, kỹ thuật quay edit chuyên nghiệp, và chiến lược content viral để đạt triệu view.',
      instructor: {
        name: 'Nguyễn Văn A',
        title: 'Senior Content Creator',
        avatar: '👨‍💼',
        experience: '5+ năm kinh nghiệm, 10M+ total views'
      },
      curriculum: [
        {
          title: 'Buổi 1-2: Hiểu về thuật toán Reel',
          lessons: ['Cách thuật toán FB/IG hoạt động', 'Yếu tố quyết định viral', 'Phân tích case study thành công']
        },
        {
          title: 'Buổi 3-4: Kỹ thuật quay video',
          lessons: ['Setup điện thoại chuyên nghiệp', 'Ánh sáng và góc quay', 'Hook đầu video thu hút']
        },
        {
          title: 'Buổi 5-6: Edit video với CapCut',
          lessons: ['Làm quen giao diện CapCut', 'Hiệu ứng trending', 'Âm thanh và text overlay']
        },
        {
          title: 'Buổi 7-8: Chiến lược đăng tải',
          lessons: ['Thời điểm đăng tối ưu', 'Hashtag strategy', 'Xây dựng content calendar']
        }
      ],
      features: [
        'Hiểu thuật toán Reel Facebook/Instagram',
        'Kỹ thuật quay video chuyên nghiệp bằng điện thoại',
        'Edit video trending với CapCut, VN',
        'Chiến lược content viral',
        'Tối ưu hashtag & âm thanh trending',
        'Thực hành với dự án thực tế',
        'Hỗ trợ 1-1 từ mentor',
        'Tham gia cộng đồng học viên VIP'
      ],
      color: '#E1306C'
    },
    'facebook-ads': {
      title: 'Đào tạo Ads Facebook',
      subtitle: 'Chạy quảng cáo Facebook từ A-Z, tối ưu chi phí',
      icon: '📈',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1920&q=80',
      level: 'Trung bình - Nâng cao',
      duration: '12 buổi (36 giờ)',
      students: '3,800+',
      rating: 4.8,
      price: '5.500.000',
      originalPrice: '8.000.000',
      description: 'Khóa học chuyên sâu về Facebook Ads, từ thiết lập đến tối ưu chiến dịch, giúp bạn đạt ROAS cao với chi phí thấp.',
      instructor: {
        name: 'Trần Thị B',
        title: 'Facebook Ads Expert',
        avatar: '👩‍💼',
        experience: '7+ năm kinh nghiệm, $5M+ ad spend managed'
      },
      curriculum: [
        {
          title: 'Buổi 1-3: Thiết lập nền tảng',
          lessons: ['Tạo Business Manager', 'Cài đặt Pixel & CAPI', 'Cấu trúc tài khoản quảng cáo']
        },
        {
          title: 'Buổi 4-6: Tạo chiến dịch',
          lessons: ['Chọn mục tiêu phù hợp', 'Targeting audience', 'Thiết kế creative hiệu quả']
        },
        {
          title: 'Buổi 7-9: Tối ưu & Scale',
          lessons: ['Đọc hiểu metrics', 'A/B testing', 'Scaling strategies']
        },
        {
          title: 'Buổi 10-12: Advanced Tactics',
          lessons: ['Retargeting & Lookalike', 'Dynamic Ads', 'Attribution & Reporting']
        }
      ],
      features: [
        'Thiết lập Business Manager chuyên nghiệp',
        'Tạo chiến dịch quảng cáo hiệu quả',
        'Targeting đúng khách hàng tiềm năng',
        'Tối ưu chi phí, tăng ROAS',
        'Phân tích báo cáo & scale chiến dịch',
        'Xử lý các vấn đề tài khoản',
        'Template ads đã test',
        'Cập nhật policy mới nhất'
      ],
      color: '#1877F2'
    },
    'page-ve-tinh': {
      title: 'Xây dựng Page Vệ Tinh',
      subtitle: 'Hệ thống Page vệ tinh để bảo vệ và mở rộng kinh doanh',
      icon: '🛸',
      image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=1920&q=80',
      level: 'Nâng cao',
      duration: '6 buổi (18 giờ)',
      students: '1,200+',
      rating: 4.7,
      price: '4.000.000',
      originalPrice: '6.000.000',
      description: 'Học cách xây dựng hệ thống page vệ tinh chuyên nghiệp để bảo vệ doanh nghiệp và mở rộng tầm với.',
      instructor: {
        name: 'Lê Văn C',
        title: 'Digital Marketing Strategist',
        avatar: '👨‍💼',
        experience: '6+ năm kinh nghiệm, quản lý 50+ pages'
      },
      curriculum: [
        {
          title: 'Buổi 1-2: Chiến lược tổng quan',
          lessons: ['Tại sao cần page vệ tinh', 'Mô hình hệ thống hiệu quả', 'Phân bổ nguồn lực']
        },
        {
          title: 'Buổi 3-4: Xây dựng hệ thống',
          lessons: ['Tạo và setup page', 'Content cho từng page', 'Kết nối và điều hướng']
        },
        {
          title: 'Buổi 5-6: Vận hành & Tối ưu',
          lessons: ['Quản lý đa page', 'Tracking hiệu quả', 'Xử lý rủi ro']
        }
      ],
      features: [
        'Chiến lược xây dựng hệ thống Page',
        'Tạo content đa dạng cho từng Page',
        'Liên kết và điều hướng traffic',
        'Bảo vệ kinh doanh khi Page chính gặp sự cố',
        'Tối ưu reach và engagement',
        'Quản lý hiệu quả nhiều page',
        'Template content ready-to-use',
        'Checklist vận hành hàng ngày'
      ],
      color: '#8B5CF6'
    }
  };

  const course = coursesData[slug] || coursesData['reel-trieu-view'];

  return (
    <>
      <Helmet>
        <title>{course.title} | ViSocial</title>
        <meta name="description" content={course.description} />
      </Helmet>

      <PageHeader 
        title={course.title}
        subtitle={course.subtitle}
        backgroundImage={course.image}
      />

      <main>
        {/* Course Overview */}
        <section className={styles.overviewSection}>
          <div className={styles.container}>
            <div className={styles.overviewGrid}>
              {/* Main Content */}
              <div className={styles.mainContent}>
                {/* Stats */}
                <div className={styles.statsBar}>
                  <div className={styles.statItem}>
                    <span className={styles.statIcon}>📊</span>
                    <span>{course.level}</span>
                  </div>
                  <div className={styles.statItem}>
                    <span className={styles.statIcon}>⏱️</span>
                    <span>{course.duration}</span>
                  </div>
                  <div className={styles.statItem}>
                    <span className={styles.statIcon}>👥</span>
                    <span>{course.students} học viên</span>
                  </div>
                  <div className={styles.statItem}>
                    <span className={styles.statIcon}>⭐</span>
                    <span>{course.rating}/5 đánh giá</span>
                  </div>
                </div>

                {/* Description */}
                <div className={styles.description}>
                  <h2>Giới thiệu khóa học</h2>
                  <p>{course.description}</p>
                </div>

                {/* Instructor */}
                <div className={styles.instructor}>
                  <h2>Giảng viên</h2>
                  <div className={styles.instructorCard}>
                    <div className={styles.instructorAvatar}>{course.instructor.avatar}</div>
                    <div className={styles.instructorInfo}>
                      <h3>{course.instructor.name}</h3>
                      <p className={styles.instructorTitle}>{course.instructor.title}</p>
                      <p className={styles.instructorExp}>{course.instructor.experience}</p>
                    </div>
                  </div>
                </div>

                {/* Curriculum */}
                <div className={styles.curriculum}>
                  <h2>Nội dung khóa học</h2>
                  <div className={styles.curriculumList}>
                    {course.curriculum.map((module, index) => (
                      <motion.div 
                        key={index}
                        className={styles.moduleItem}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className={styles.moduleHeader}>
                          <span className={styles.moduleNumber}>{index + 1}</span>
                          <h3>{module.title}</h3>
                        </div>
                        <ul className={styles.lessonList}>
                          {module.lessons.map((lesson, idx) => (
                            <li key={idx}>
                              <span className={styles.lessonIcon}>📝</span>
                              {lesson}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* What You'll Learn */}
                <div className={styles.features}>
                  <h2>Bạn sẽ học được gì?</h2>
                  <div className={styles.featureGrid}>
                    {course.features.map((feature, index) => (
                      <div key={index} className={styles.featureItem}>
                        <span className={styles.checkIcon}>✓</span>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className={styles.sidebar}>
                <div className={styles.priceCard}>
                  <div className={styles.courseIcon} style={{ background: course.color }}>
                    {course.icon}
                  </div>
                  <div className={styles.priceInfo}>
                    <span className={styles.originalPrice}>{course.originalPrice}đ</span>
                    <span className={styles.currentPrice}>{course.price}đ</span>
                    <span className={styles.discount}>
                      Tiết kiệm {parseInt(course.originalPrice.replace(/\./g, '')) - parseInt(course.price.replace(/\./g, ''))}đ
                    </span>
                  </div>
                  <button className={styles.enrollBtn}>
                    🎓 Đăng ký ngay
                  </button>
                  <button className={styles.trialBtn}>
                    📞 Tư vấn miễn phí
                  </button>
                  <div className={styles.guarantee}>
                    <span>✅</span>
                    <span>Hoàn tiền 100% nếu không hài lòng sau 3 buổi</span>
                  </div>
                  <ul className={styles.includes}>
                    <li>📹 {course.duration} học trực tiếp</li>
                    <li>📚 Tài liệu & template</li>
                    <li>💬 Hỗ trợ 1-1 từ mentor</li>
                    <li>🎓 Chứng chỉ hoàn thành</li>
                    <li>👥 Cộng đồng học viên VIP</li>
                  </ul>
                </div>
              </div>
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
              <h2>Sẵn sàng nâng cao kỹ năng?</h2>
              <p>Đăng ký ngay để nhận ưu đãi đặc biệt!</p>
              <div className={styles.ctaButtons}>
                <button className={styles.ctaPrimary}>Đăng ký ngay</button>
                <Link to="/training" className={styles.ctaSecondary}>Xem khóa khác</Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
};

export default TrainingDetailPage;
