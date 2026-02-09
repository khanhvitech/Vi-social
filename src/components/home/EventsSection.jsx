import { motion } from 'framer-motion';
import styles from './EventsSection.module.css';

const EventsSection = () => {
  const events = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop',
      title: 'Workshop Marketing Facebook'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=600&h=400&fit=crop',
      title: 'Hội thảo Digital Marketing'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=600&h=400&fit=crop',
      title: 'Team Building ViSocial'
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
      title: 'Đào tạo nội bộ'
    }
  ];

  return (
    <section className={styles.events}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Hoạt Động Nổi Bật</h2>
          <p className={styles.subtitle}>
            Những khoảnh khắc đáng nhớ trong hành trình phát triển của ViSocial
          </p>
        </div>

        <div className={styles.grid}>
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              className={styles.imageWrapper}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <img src={event.image} alt={event.title} className={styles.image} />
              <div className={styles.overlay}>
                <h3 className={styles.eventTitle}>{event.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
