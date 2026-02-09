import { useState } from 'react';
import PropTypes from 'prop-types';
import Modal from './Modal';
import { Button, Input } from './index';
import styles from './ConsultModal.module.css';

const ConsultModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Giả lập gửi form
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setSubmitStatus('success');
    setIsSubmitting(false);
    
    // Reset form sau 2 giây
    setTimeout(() => {
      setFormData({ name: '', phone: '', email: '', service: '', message: '' });
      setSubmitStatus(null);
      onClose();
    }, 2000);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Đăng Ký Tư Vấn Miễn Phí">
      {submitStatus === 'success' ? (
        <div className={styles.success}>
          <div className={styles.successIcon}>
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <h4>Đăng ký thành công!</h4>
          <p>Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className={styles.form}>
          <Input
            label="Họ và tên *"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Nhập họ và tên của bạn"
            required
          />
          
          <Input
            label="Số điện thoại *"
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
            placeholder="Nhập email (không bắt buộc)"
          />

          <div className={styles.selectWrapper}>
            <label className={styles.label}>Dịch vụ quan tâm</label>
            <select 
              name="service" 
              value={formData.service} 
              onChange={handleChange}
              className={styles.select}
            >
              <option value="">Chọn dịch vụ</option>
              <option value="facebook">Dịch vụ Facebook</option>
              <option value="zalo">Dịch vụ Zalo</option>
              <option value="ads">Chạy Ads Facebook</option>
              <option value="fanpage">Xây Fanpage triệu view</option>
              <option value="training">Đào tạo Marketing</option>
              <option value="other">Khác</option>
            </select>
          </div>
          
          <div className={styles.textareaWrapper}>
            <label className={styles.label}>Nội dung cần tư vấn</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Mô tả ngắn gọn nhu cầu của bạn..."
              rows={4}
              className={styles.textarea}
            />
          </div>

          <Button 
            type="submit" 
            variant="primary" 
            size="large" 
            fullWidth
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Đang gửi...' : 'Gửi đăng ký'}
          </Button>

          <p className={styles.note}>
            * Thông tin của bạn được bảo mật tuyệt đối
          </p>
        </form>
      )}
    </Modal>
  );
};

ConsultModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired
};

export default ConsultModal;
