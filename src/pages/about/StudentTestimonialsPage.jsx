import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '../../components/layout/PageHeader';
import styles from './StudentTestimonialsPage.module.css';

const testimonials = [
  {
    id: 1,
    name: 'Nguyễn Văn Minh',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    course: 'Đào tạo Ads Facebook',
    rating: 5,
    date: '15/01/2026',
    content: 'Khóa học rất thực chiến, giảng viên có nhiều case study thực tế. Sau khóa học, tôi đã áp dụng được ngay vào công việc và tăng hiệu quả quảng cáo lên 300%.',
    results: 'Tăng ROAS từ 2x lên 6x sau 1 tháng'
  },
  {
    id: 2,
    name: 'Trần Thị Hồng',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    course: 'Xây Page Reel Triệu View',
    rating: 5,
    date: '20/12/2025',
    content: 'Ban đầu tôi không biết gì về làm content video, nhưng sau khóa học của ViSocial, page của tôi đã có nhiều video đạt hàng trăm nghìn view. Cảm ơn team rất nhiều!',
    results: 'Video đạt 1.5 triệu view sau 2 tuần'
  },
  {
    id: 3,
    name: 'Lê Hoàng Nam',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
    course: 'Marketing Zalo',
    rating: 5,
    date: '05/01/2026',
    content: 'Khóa học Zalo Marketing giúp tôi xây dựng được hệ thống group Zalo với hơn 5000 thành viên chất lượng. Doanh số từ kênh này đã tăng đáng kể.',
    results: 'Xây dựng 5 group với 5000+ thành viên'
  },
  {
    id: 4,
    name: 'Phạm Thị Lan',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    course: 'Đào tạo Ads Facebook',
    rating: 5,
    date: '28/11/2025',
    content: 'Tôi đã học nhiều khóa Facebook Ads nhưng đây là khóa thực chiến nhất. Giảng viên hướng dẫn từ A-Z, có mentor support sau khóa học.',
    results: 'Giảm 50% chi phí quảng cáo, tăng 200% lead'
  },
  {
    id: 5,
    name: 'Hoàng Văn Đức',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
    course: 'Xây Page Reel Triệu View',
    rating: 5,
    date: '10/12/2025',
    content: 'Từ một người không biết gì về video marketing, giờ tôi đã có page với 50k followers và nhiều video viral. Đầu tư vào khóa học này thực sự xứng đáng.',
    results: 'Page đạt 50k followers trong 3 tháng'
  },
  {
    id: 6,
    name: 'Nguyễn Thị Mai',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop',
    course: 'Page Vệ Tinh',
    rating: 5,
    date: '18/01/2026',
    content: 'Chiến lược page vệ tinh mà ViSocial chia sẻ cực kỳ hiệu quả. Tôi đã xây được hệ thống 10 page vệ tinh, traffic về page chính tăng gấp 5 lần.',
    results: 'Hệ thống 10 page vệ tinh, reach tăng 500%'
  }
];

const courses = ['Tất cả', 'Đào tạo Ads Facebook', 'Xây Page Reel Triệu View', 'Marketing Zalo', 'Page Vệ Tinh'];

const StudentTestimonialsPage = () => {
  const [selectedCourse, setSelectedCourse] = useState('Tất cả');
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);

  const filteredTestimonials = selectedCourse === 'Tất cả' 
    ? testimonials 
    : testimonials.filter(t => t.course === selectedCourse);

  return (
    <>
      <Helmet>
        <title>Cảm Nhận Học Viên - ViSocial</title>
        <meta name="description" content="Đọc những chia sẻ từ các học viên đã tham gia các khóa đào tạo Marketing tại ViSocial." />
      </Helmet>

      <PageHeader 
        title="Cảm Nhận Học Viên" 
        subtitle="Những chia sẻ chân thực từ học viên đã đồng hành cùng ViSocial" 
      />

      <section className={styles.testimonials}>
        <div className={styles.container}>
          {/* Stats */}
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>3000+</span>
              <span className={styles.statLabel}>Học viên đào tạo</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>98%</span>
              <span className={styles.statLabel}>Hài lòng</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>4.9/5</span>
              <span className={styles.statLabel}>Đánh giá trung bình</span>
            </div>
          </div>

          {/* Filter */}
          <div className={styles.filter}>
            {courses.map(course => (
              <button
                key={course}
                className={`${styles.filterBtn} ${selectedCourse === course ? styles.active : ''}`}
                onClick={() => setSelectedCourse(course)}
              >
                {course}
              </button>
            ))}
          </div>

          {/* Testimonials Grid */}
          <motion.div className={styles.grid} layout>
            <AnimatePresence>
              {filteredTestimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  className={styles.card}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  onClick={() => setSelectedTestimonial(testimonial)}
                >
                  <div className={styles.cardHeader}>
                    <img src={testimonial.avatar} alt={testimonial.name} className={styles.avatar} />
                    <div>
                      <h4 className={styles.name}>{testimonial.name}</h4>
                      <span className={styles.course}>{testimonial.course}</span>
                    </div>
                  </div>
                  
                  <div className={styles.rating}>
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#FBBF24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    ))}
                  </div>
                  
                  <p className={styles.content}>"{testimonial.content}"</p>
                  
                  <div className={styles.result}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    {testimonial.results}
                  </div>
                  
                  <span className={styles.date}>{testimonial.date}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* CTA */}
          <div className={styles.cta}>
            <h3>Bạn muốn đạt được kết quả tương tự?</h3>
            <p>Đăng ký tư vấn để chọn khóa học phù hợp với bạn</p>
            <a href="/#contact" className={styles.ctaBtn}>
              Đăng ký tư vấn miễn phí
            </a>
          </div>
        </div>
      </section>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedTestimonial && (
          <motion.div 
            className={styles.modalOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedTestimonial(null)}
          >
            <motion.div 
              className={styles.modal}
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={e => e.stopPropagation()}
            >
              <button className={styles.closeBtn} onClick={() => setSelectedTestimonial(null)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12"/>
                </svg>
              </button>
              
              <div className={styles.modalContent}>
                <img src={selectedTestimonial.avatar} alt={selectedTestimonial.name} className={styles.modalAvatar} />
                <h3>{selectedTestimonial.name}</h3>
                <span className={styles.modalCourse}>{selectedTestimonial.course}</span>
                
                <div className={styles.rating}>
                  {[...Array(selectedTestimonial.rating)].map((_, i) => (
                    <svg key={i} width="24" height="24" viewBox="0 0 24 24" fill="#FBBF24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                </div>
                
                <p className={styles.modalQuote}>"{selectedTestimonial.content}"</p>
                
                <div className={styles.modalResult}>
                  <h5>Kết quả đạt được:</h5>
                  <p>{selectedTestimonial.results}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default StudentTestimonialsPage;
