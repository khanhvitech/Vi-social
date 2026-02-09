import { motion } from 'framer-motion';
import styles from './BrandStory.module.css';

const BrandStory = () => {
  return (
    <section className={styles.brandStory}>
      <div className={styles.container}>
        <motion.div 
          className={styles.content}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={styles.title}>Câu Chuyện Thương Hiệu</h2>
          
          <p>
            ViSocial bắt đầu từ một nhóm nhỏ những người đam mê Digital Marketing với khát vọng 
            mang đến sự thay đổi tích cực cho cộng đồng doanh nghiệp Việt Nam. Năm 2018, khi 
            mạng xã hội đang bùng nổ tại Việt Nam, chúng tôi nhận ra rằng nhiều doanh nghiệp 
            vẫn chưa tận dụng được sức mạnh của các nền tảng này.
          </p>
          
          <p>
            Từ một team nhỏ 5 người, ViSocial đã phát triển thành đơn vị với hơn 30 chuyên gia, 
            phục vụ hàng trăm khách hàng trên khắp cả nước. Chúng tôi tự hào đã giúp nhiều 
            doanh nghiệp từ không ai biết đến trở thành những thương hiệu được yêu thích trên 
            mạng xã hội.
          </p>
          
          <p>
            Hành trình của chúng tôi không chỉ là câu chuyện về sự phát triển của một công ty, 
            mà còn là câu chuyện về niềm tin, sự kiên trì và cam kết mang đến giá trị thực sự 
            cho khách hàng. ViSocial sẽ tiếp tục đồng hành cùng bạn trong hành trình chinh phục 
            thế giới số.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default BrandStory;
