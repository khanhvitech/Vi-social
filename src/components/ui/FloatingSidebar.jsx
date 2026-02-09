import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './FloatingSidebar.module.css';

const FloatingSidebar = ({ onOpenConsult }) => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { type: 'bot', text: 'Xin chào! 👋 Tôi là trợ lý ảo của ViSocial. Tôi có thể giúp gì cho bạn?' }
  ]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    // Thêm tin nhắn người dùng
    setChatMessages(prev => [...prev, { type: 'user', text: chatMessage }]);
    setChatMessage('');

    // Bot reply sau 1 giây
    setTimeout(() => {
      setChatMessages(prev => [...prev, { 
        type: 'bot', 
        text: 'Cảm ơn bạn đã liên hệ! Nhân viên tư vấn sẽ phản hồi trong ít phút. Hoặc bạn có thể gọi hotline: 0987.654.321 để được hỗ trợ nhanh hơn.'
      }]);
    }, 1000);
  };

  const socialLinks = [
    { 
      name: 'Zalo', 
      icon: 'Z',
      color: '#0068FF',
      url: 'https://zalo.me/0987654321'
    },
    { 
      name: 'Messenger', 
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.13.26.35.27.57l.05 1.78c.04.57.61.94 1.13.71l1.98-.87c.17-.08.36-.1.53-.06.91.25 1.87.38 2.9.38 5.64 0 10-4.13 10-9.7S17.64 2 12 2zm1 12.95l-2.5-2.67-4.89 2.67 5.38-5.71 2.56 2.67 4.83-2.67-5.38 5.71z"/>
        </svg>
      ),
      color: '#0084FF',
      url: 'https://m.me/visocial'
    },
    { 
      name: 'Hotline', 
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
        </svg>
      ),
      color: '#22C55E',
      url: 'tel:0987654321'
    }
  ];

  return (
    <>
      {/* Social Links */}
      <div className={styles.sidebar}>
        {socialLinks.map((social, index) => (
          <motion.a
            key={social.name}
            href={social.url}
            target={social.url.startsWith('http') ? '_blank' : '_self'}
            rel="noopener noreferrer"
            className={styles.socialBtn}
            style={{ backgroundColor: social.color }}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            title={social.name}
          >
            {typeof social.icon === 'string' ? (
              <span className={styles.iconText}>{social.icon}</span>
            ) : (
              social.icon
            )}
          </motion.a>
        ))}
        
        {/* Consult Button */}
        <motion.button
          className={styles.socialBtn}
          style={{ backgroundColor: '#F97316' }}
          onClick={onOpenConsult}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          title="Đăng ký tư vấn"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
          </svg>
        </motion.button>

        {/* Chat Button */}
        <motion.button
          className={`${styles.socialBtn} ${styles.chatBtn}`}
          onClick={() => setIsChatOpen(!isChatOpen)}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          title="Chat với chúng tôi"
        >
          {isChatOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          )}
        </motion.button>
      </div>

      {/* Chat Box */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            className={styles.chatBox}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            <div className={styles.chatHeader}>
              <div className={styles.chatHeaderInfo}>
                <div className={styles.chatAvatar}>V</div>
                <div>
                  <h4>ViSocial Support</h4>
                  <span className={styles.onlineStatus}>
                    <span className={styles.onlineDot}></span>
                    Online
                  </span>
                </div>
              </div>
              <button className={styles.chatClose} onClick={() => setIsChatOpen(false)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12"/>
                </svg>
              </button>
            </div>

            <div className={styles.chatMessages}>
              {chatMessages.map((msg, index) => (
                <div 
                  key={index} 
                  className={`${styles.message} ${msg.type === 'user' ? styles.userMessage : styles.botMessage}`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <form className={styles.chatInput} onSubmit={handleSendMessage}>
              <input
                type="text"
                placeholder="Nhập tin nhắn..."
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
              />
              <button type="submit">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="22" y1="2" x2="11" y2="13"/>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FloatingSidebar;
