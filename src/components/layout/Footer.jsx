import { useState } from 'react';
import { Link } from 'react-router-dom';
import { companyInfo } from '../../data/navigation';
import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');

  const footerLinks = {
    about: [
      { label: 'Về chúng tôi', path: '/about' },
      { label: 'Đội ngũ nhân sự', path: '/about/team' },
      { label: 'Tuyển dụng', path: '/about/careers' },
      { label: 'Cảm nhận học viên', path: '/about/testimonials' }
    ],
    services: [
      { label: 'Dịch vụ Facebook', path: '/services/facebook' },
      { label: 'Dịch vụ Zalo', path: '/services/zalo' },
      { label: 'Dịch vụ khác', path: '/services/other' },
      { label: 'Phần mềm Marketing', path: '/software' }
    ],
    training: [
      { label: 'Đào tạo Reel Triệu View', path: '/training/reel-trieu-view' },
      { label: 'Đào tạo Ads Facebook', path: '/training/facebook-ads' },
      { label: 'Page vệ tinh', path: '/training/page-ve-tinh' }
    ],
    news: [
      { label: 'Tin mới nhất', path: '/news' },
      { label: 'Digital Marketing', path: '/news/category/digital-marketing' },
      { label: 'Facebook', path: '/news/category/facebook' },
      { label: 'Zalo', path: '/news/category/zalo' },
      { label: 'TikTok', path: '/news/category/tiktok' }
    ]
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email) {
      alert(`Cảm ơn bạn đã đăng ký! Chúng tôi sẽ gửi tin tức đến ${email}`);
      setEmail('');
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.decorCircle}></div>
      <div className={styles.container}>
        {/* Newsletter Section */}
        <div className={styles.topSection}>
          <div className={styles.newsletter}>
            <h3>📬 Nhận tin tức mới nhất</h3>
            <p>Đăng ký để nhận các chiến lược Marketing hiệu quả nhất!</p>
          </div>
          <form className={styles.newsletterForm} onSubmit={handleNewsletterSubmit}>
            <input 
              type="email" 
              placeholder="Email của bạn..." 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Đăng ký</button>
          </form>
        </div>

        <div className={styles.grid}>
          {/* Company Info */}
          <div className={styles.companyInfo}>
            <Link to="/" className={styles.logo}>
              <div className={styles.logoIcon}>
                <span>V</span>
              </div>
              <span className={styles.logoText}>{companyInfo.name}</span>
            </Link>
            <p className={styles.description}>
              {companyInfo.description}
            </p>
            <p className={styles.taxCode}>
              🏢 <strong>MST:</strong> {companyInfo.taxCode}
            </p>
            <div className={styles.socialLinks}>
              <a href={companyInfo.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href={companyInfo.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="Youtube">
                <i className="fab fa-youtube"></i>
              </a>
              <a href={companyInfo.social.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                <i className="fab fa-tiktok"></i>
              </a>
              <a href={companyInfo.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href={companyInfo.social.zalo} target="_blank" rel="noopener noreferrer" aria-label="Zalo">
                <i className="fas fa-comment-dots"></i>
              </a>
            </div>
          </div>

          {/* About Links */}
          <div className={styles.linkColumn}>
            <h4 className={styles.columnTitle}>Giới thiệu</h4>
            <ul className={styles.linkList}>
              {footerLinks.about.map((link, index) => (
                <li key={index}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className={styles.linkColumn}>
            <h4 className={styles.columnTitle}>Dịch vụ</h4>
            <ul className={styles.linkList}>
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Training Links */}
          <div className={styles.linkColumn}>
            <h4 className={styles.columnTitle}>Đào tạo</h4>
            <ul className={styles.linkList}>
              {footerLinks.training.map((link, index) => (
                <li key={index}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* News Links */}
          <div className={styles.linkColumn}>
            <h4 className={styles.columnTitle}>Tin tức</h4>
            <ul className={styles.linkList}>
              {footerLinks.news.map((link, index) => (
                <li key={index}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className={styles.bottom}>
          <div className={styles.contactInfo}>
            <a href={`tel:${companyInfo.phone.replace(/\s/g, '')}`} className={styles.contactItem}>
              <i className="fas fa-phone"></i>
              <span>{companyInfo.phone}</span>
            </a>
            <a href={`mailto:${companyInfo.email}`} className={styles.contactItem}>
              <i className="fas fa-envelope"></i>
              <span>{companyInfo.email}</span>
            </a>
            <div className={styles.contactItem}>
              <i className="fas fa-map-marker-alt"></i>
              <span>{companyInfo.address}</span>
            </div>
          </div>
          <div className={styles.copyright}>
            <p>© {currentYear} {companyInfo.name}. Tất cả quyền được bảo lưu.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
