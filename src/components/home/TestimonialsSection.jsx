import { testimonials } from '../../data/testimonials';
import { Carousel } from '../ui';
import styles from './TestimonialsSection.module.css';

const TestimonialsSection = () => {
  return (
    <section className={styles.testimonials}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Khách Hàng Nói Gì Về Chúng Tôi</h2>
          <p className={styles.subtitle}>
            Hàng trăm doanh nghiệp đã tin tưởng và đồng hành cùng ViSocial
          </p>
        </div>

        <Carousel 
          autoPlay={true} 
          interval={5000}
          slidesToShow={3}
          showDots={true}
          showArrows={true}
        >
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className={styles.card}>
              <div className={styles.quote}>
                <i className="fas fa-quote-left"></i>
              </div>
              <p className={styles.text}>{testimonial.text}</p>
              <div className={styles.author}>
                <div className={styles.avatar}>
                  <span>{testimonial.avatar}</span>
                </div>
                <div className={styles.authorInfo}>
                  <h4 className={styles.authorName}>{testimonial.author}</h4>
                  <p className={styles.authorPosition}>{testimonial.position}</p>
                </div>
              </div>
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
};

export default TestimonialsSection;
