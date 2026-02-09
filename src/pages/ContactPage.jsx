import { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import PageHeader from '../components/layout/PageHeader';
import styles from './ContactPage.module.css';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitted(true);
  };

  const contactInfo = [
    {
      icon: '📍',
      title: 'Địa chỉ văn phòng',
      content: '123 Nguyễn Văn Linh, Quận 7, TP.HCM',
      link: 'https://maps.google.com'
    },
    {
      icon: '📞',
      title: 'Hotline',
      content: '0987 654 321',
      subContent: 'Hỗ trợ 24/7',
      link: 'tel:0987654321'
    },
    {
      icon: '📧',
      title: 'Email',
      content: 'contact@visocial.vn',
      link: 'mailto:contact@visocial.vn'
    },
    {
      icon: '💬',
      title: 'Zalo OA',
      content: 'ViSocial Official',
      link: 'https://zalo.me/visocial'
    }
  ];

  const services = [
    'Dịch vụ Facebook Marketing',
    'Dịch vụ Zalo Marketing',
    'Dịch vụ TikTok Marketing',
    'Phần mềm Marketing',
    'Đào tạo Marketing',
    'Tư vấn chiến lược',
    'Khác'
  ];

  const faqs = [
    {
      question: 'Thời gian phản hồi sau khi gửi form?',
      answer: 'Chúng tôi cam kết phản hồi trong vòng 2 giờ trong giờ hành chính (8h-18h).'
    },
    {
      question: 'Có được tư vấn miễn phí không?',
      answer: 'Có! Chúng tôi tư vấn miễn phí về chiến lược marketing phù hợp với doanh nghiệp của bạn.'
    },
    {
      question: 'Có thể gặp trực tiếp tại văn phòng không?',
      answer: 'Có! Bạn có thể đặt lịch hẹn trước để gặp trực tiếp đội ngũ tư vấn của chúng tôi.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Liên hệ | ViSocial</title>
        <meta name="description" content="Liên hệ ViSocial để được tư vấn về các giải pháp Marketing Social. Hotline: 0987 654 321. Email: contact@visocial.vn" />
      </Helmet>

      <PageHeader 
        title="Liên hệ với chúng tôi"
        subtitle="Hãy để lại thông tin, chúng tôi sẽ liên hệ tư vấn miễn phí cho bạn"
        backgroundImage="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=1920&q=80"
      />

      <main>
        {/* Contact Info Cards */}
        <section className={styles.contactInfoSection}>
          <div className={styles.container}>
            <div className={styles.infoGrid}>
              {contactInfo.map((info, index) => (
                <motion.a 
                  key={index}
                  href={info.link}
                  className={styles.infoCard}
                  target={info.link.startsWith('http') ? '_blank' : undefined}
                  rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className={styles.infoIcon}>{info.icon}</div>
                  <div className={styles.infoContent}>
                    <h3>{info.title}</h3>
                    <p>{info.content}</p>
                    {info.subContent && <span>{info.subContent}</span>}
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className={styles.formSection}>
          <div className={styles.container}>
            <div className={styles.formWrapper}>
              {/* Form */}
              <motion.div 
                className={styles.formCard}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className={styles.formHeader}>
                  <h2>Gửi yêu cầu tư vấn</h2>
                  <p>Điền thông tin bên dưới, chúng tôi sẽ liên hệ bạn sớm nhất</p>
                </div>

                {!submitted ? (
                  <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label>Họ và tên *</label>
                        <input 
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Nhập họ tên của bạn"
                          required
                        />
                      </div>
                      <div className={styles.formGroup}>
                        <label>Số điện thoại *</label>
                        <input 
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Nhập số điện thoại"
                          required
                        />
                      </div>
                    </div>

                    <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label>Email *</label>
                        <input 
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Nhập email của bạn"
                          required
                        />
                      </div>
                      <div className={styles.formGroup}>
                        <label>Công ty</label>
                        <input 
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Tên công ty (nếu có)"
                        />
                      </div>
                    </div>

                    <div className={styles.formGroup}>
                      <label>Dịch vụ quan tâm *</label>
                      <select 
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                      >
                        <option value="">-- Chọn dịch vụ --</option>
                        {services.map((service, index) => (
                          <option key={index} value={service}>{service}</option>
                        ))}
                      </select>
                    </div>

                    <div className={styles.formGroup}>
                      <label>Nội dung tin nhắn</label>
                      <textarea 
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Mô tả nhu cầu của bạn..."
                        rows={4}
                      />
                    </div>

                    <button 
                      type="submit" 
                      className={styles.submitBtn}
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <span className={styles.spinner}></span>
                          Đang gửi...
                        </>
                      ) : (
                        <>
                          📤 Gửi yêu cầu tư vấn
                        </>
                      )}
                    </button>
                  </form>
                ) : (
                  <div className={styles.successMessage}>
                    <span className={styles.successIcon}>✅</span>
                    <h3>Gửi yêu cầu thành công!</h3>
                    <p>Cảm ơn bạn đã liên hệ. Chúng tôi sẽ phản hồi trong vòng 2 giờ.</p>
                    <button 
                      className={styles.resetBtn}
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          phone: '',
                          company: '',
                          service: '',
                          message: ''
                        });
                      }}
                    >
                      Gửi yêu cầu khác
                    </button>
                  </div>
                )}
              </motion.div>

              {/* FAQ & Map */}
              <motion.div 
                className={styles.sideContent}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                {/* Quick FAQ */}
                <div className={styles.faqCard}>
                  <h3>❓ Câu hỏi thường gặp</h3>
                  <div className={styles.faqList}>
                    {faqs.map((faq, index) => (
                      <div key={index} className={styles.faqItem}>
                        <h4>{faq.question}</h4>
                        <p>{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Working Hours */}
                <div className={styles.hoursCard}>
                  <h3>🕐 Giờ làm việc</h3>
                  <ul>
                    <li>
                      <span>Thứ 2 - Thứ 6:</span>
                      <strong>8:00 - 18:00</strong>
                    </li>
                    <li>
                      <span>Thứ 7:</span>
                      <strong>8:00 - 12:00</strong>
                    </li>
                    <li>
                      <span>Chủ nhật:</span>
                      <strong>Nghỉ</strong>
                    </li>
                  </ul>
                  <p className={styles.hoursNote}>
                    💬 Hỗ trợ online 24/7 qua Zalo & Messenger
                  </p>
                </div>

                {/* Social Links */}
                <div className={styles.socialCard}>
                  <h3>🌐 Kết nối với chúng tôi</h3>
                  <div className={styles.socialLinks}>
                    <a href="#" className={styles.socialFacebook}>
                      <i className="fab fa-facebook-f"></i>
                    </a>
                    <a href="#" className={styles.socialYoutube}>
                      <i className="fab fa-youtube"></i>
                    </a>
                    <a href="#" className={styles.socialTiktok}>
                      <i className="fab fa-tiktok"></i>
                    </a>
                    <a href="#" className={styles.socialLinkedin}>
                      <i className="fab fa-linkedin-in"></i>
                    </a>
                    <a href="#" className={styles.socialZalo}>
                      <span>Zalo</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className={styles.mapSection}>
          <div className={styles.container}>
            <motion.div 
              className={styles.mapWrapper}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className={styles.mapHeader}>
                <h2>📍 Vị trí văn phòng</h2>
                <p>123 Nguyễn Văn Linh, Quận 7, TP. Hồ Chí Minh</p>
              </div>
              <div className={styles.map}>
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3920.023036795653!2d106.69916841533417!3d10.731564792346566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f9023a3a85d%3A0x4e4b1e6c8f0c6c0a!2zTmd1eeG7hW4gVsSDbiBMaW5oLCBRdeG6rW4gNywgVGjDoG5oIHBo4buRIEjhu5MgQ2jDrSBNaW5o!5e0!3m2!1svi!2s!4v1635000000000!5m2!1svi!2s"
                  width="100%"
                  height="400"
                  style={{ border: 0, borderRadius: '16px' }}
                  allowFullScreen=""
                  loading="lazy"
                  title="ViSocial Office Location"
                />
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
};

export default ContactPage;
