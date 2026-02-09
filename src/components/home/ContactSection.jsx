import { useState } from 'react';
import { motion } from 'framer-motion';
import { Input, Textarea } from '../ui';
import { Button } from '../ui';
import styles from './ContactSection.module.css';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('idle'); // idle, success, error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSubmitStatus('success');
      setFormData({ name: '', phone: '', email: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }
  };

  return (
    <section className={styles.contact} id="contact">
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Left Column - Info */}
          <motion.div 
            className={styles.info}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className={styles.title}>Liên Hệ Tư Vấn</h2>
            <p className={styles.subtitle}>
              Đội ngũ chuyên gia của chúng tôi sẵn sàng tư vấn và hỗ trợ bạn 24/7. 
              Hãy để lại thông tin, chúng tôi sẽ liên hệ trong thời gian sớm nhất!
            </p>

            <div className={styles.leaders}>
              <div className={styles.leaderCard}>
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face" 
                  alt="CEO" 
                  className={styles.leaderImage}
                />
                <div className={styles.leaderInfo}>
                  <h4>Nguyễn Văn Đạt</h4>
                  <p>CEO & Founder</p>
                </div>
              </div>
              <div className={styles.leaderCard}>
                <img 
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face" 
                  alt="COO" 
                  className={styles.leaderImage}
                />
                <div className={styles.leaderInfo}>
                  <h4>Trần Minh Anh</h4>
                  <p>Co-Founder & COO</p>
                </div>
              </div>
            </div>

            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <i className="fas fa-phone"></i>
                <span>0909 123 456</span>
              </div>
              <div className={styles.contactItem}>
                <i className="fas fa-envelope"></i>
                <span>info@visocial.vn</span>
              </div>
              <div className={styles.contactItem}>
                <i className="fas fa-map-marker-alt"></i>
                <span>123 Đường ABC, Quận XYZ, TP. Hồ Chí Minh</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div 
            className={styles.formWrapper}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className={styles.form}>
              <Input
                label="Họ và tên"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Nhập họ và tên của bạn"
                required
              />
              <Input
                label="Số điện thoại"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Nhập số điện thoại"
                required
              />
              <Input
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Nhập địa chỉ email"
                required
              />
              <Textarea
                label="Mong muốn tư vấn gì?"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Mô tả nhu cầu của bạn..."
                required
                rows={4}
              />

              <Button 
                type="submit" 
                variant="primary" 
                size="large" 
                fullWidth
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Đang gửi...' : 'Gửi thông tin'}
              </Button>

              {submitStatus === 'success' && (
                <div className={styles.successMessage}>
                  <i className="fas fa-check-circle"></i>
                  Gửi thông tin thành công! Chúng tôi sẽ liên hệ bạn sớm.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className={styles.errorMessage}>
                  <i className="fas fa-exclamation-circle"></i>
                  Có lỗi xảy ra. Vui lòng thử lại sau.
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
