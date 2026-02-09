import { motion } from 'framer-motion';
import styles from './MVVSection.module.css';

const MVVSection = () => {
  const mvvData = [
    {
      id: 1,
      icon: 'fa-bullseye',
      title: 'Sứ Mệnh',
      content: 'Đồng hành cùng doanh nghiệp Việt Nam trong hành trình chuyển đổi số, mang đến những giải pháp Marketing Social Media hiệu quả và bền vững.',
      items: null
    },
    {
      id: 2,
      icon: 'fa-eye',
      title: 'Tầm Nhìn',
      content: 'Trở thành đơn vị hàng đầu về Marketing Social Media tại Việt Nam, được khách hàng tin tưởng và đối tác tôn trọng.',
      items: null
    },
    {
      id: 3,
      icon: 'fa-gem',
      title: 'Giá Trị Cốt Lõi',
      content: null,
      items: [
        'Chuyên nghiệp: Làm việc với tinh thần trách nhiệm cao nhất',
        'Sáng tạo: Luôn đổi mới và tìm kiếm giải pháp tốt nhất',
        'Tận tâm: Đặt lợi ích khách hàng lên hàng đầu',
        'Minh bạch: Cam kết rõ ràng, báo cáo chi tiết',
        'Đồng hành: Cùng khách hàng vượt qua mọi thách thức'
      ]
    }
  ];

  return (
    <section className={styles.mvv}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Sứ Mệnh - Tầm Nhìn - Giá Trị</h2>
        </div>

        <div className={styles.grid}>
          {mvvData.map((item, index) => (
            <motion.div
              key={item.id}
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className={styles.icon}>
                <i className={`fas ${item.icon}`}></i>
              </div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              {item.content && (
                <p className={styles.cardContent}>{item.content}</p>
              )}
              {item.items && (
                <ul className={styles.list}>
                  {item.items.map((listItem, i) => (
                    <li key={i}>
                      <i className="fas fa-check"></i>
                      <span>{listItem}</span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MVVSection;
