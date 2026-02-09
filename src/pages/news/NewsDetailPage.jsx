import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import styles from './NewsDetailPage.module.css';

const NewsDetailPage = () => {
  const { slug } = useParams();

  // Sample news data - in real app this would come from API
  const newsData = {
    'xu-huong-digital-marketing-2026': {
      id: 1,
      title: '10 Xu hướng Digital Marketing không thể bỏ lỡ năm 2026',
      excerpt: 'Khám phá những xu hướng marketing mới nhất sẽ định hình ngành trong năm tới.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      category: 'Digital Marketing',
      categorySlug: 'digital-marketing',
      author: 'Nguyễn Văn A',
      authorAvatar: '👨‍💼',
      authorBio: 'Chuyên gia Digital Marketing với 10+ năm kinh nghiệm',
      date: '08/02/2026',
      readTime: '8 phút',
      views: 2450,
      content: `
        <p>Năm 2026 đánh dấu sự chuyển mình mạnh mẽ của ngành Digital Marketing với nhiều xu hướng mới đầy hứa hẹn. Dưới đây là 10 xu hướng quan trọng nhất mà các marketer cần nắm bắt.</p>
        
        <h2>1. AI và Machine Learning trong Marketing</h2>
        <p>Trí tuệ nhân tạo không còn là tương lai mà đã trở thành hiện thực. Các công cụ AI như ChatGPT, Claude đang cách mạng hóa cách chúng ta tạo content, phân tích dữ liệu và tương tác với khách hàng.</p>
        <p>Doanh nghiệp nên bắt đầu tích hợp AI vào quy trình marketing để tối ưu hiệu suất và tiết kiệm thời gian.</p>
        
        <h2>2. Video ngắn tiếp tục thống trị</h2>
        <p>TikTok, Reels, và Shorts vẫn là những định dạng content có engagement cao nhất. Người dùng ngày càng ưa thích nội dung ngắn gọn, súc tích.</p>
        <p>Các thương hiệu cần đầu tư nhiều hơn vào video marketing, đặc biệt là các video dưới 60 giây.</p>
        
        <h2>3. Social Commerce phát triển mạnh</h2>
        <p>Mua sắm trực tiếp trên mạng xã hội đang bùng nổ. TikTok Shop, Facebook Marketplace, và Zalo đang trở thành kênh bán hàng chính của nhiều doanh nghiệp.</p>
        
        <h2>4. Personalization at Scale</h2>
        <p>Cá nhân hóa trải nghiệm khách hàng ở quy mô lớn nhờ công nghệ AI và data analytics. Khách hàng mong đợi những thông điệp và đề xuất phù hợp với nhu cầu cá nhân.</p>
        
        <h2>5. Voice Search Optimization</h2>
        <p>Với sự phổ biến của smart speakers và voice assistants, tối ưu hóa cho tìm kiếm bằng giọng nói trở nên quan trọng hơn bao giờ hết.</p>
        
        <h2>6. Influencer Marketing tiến hóa</h2>
        <p>Micro và nano influencers đang chứng minh hiệu quả cao hơn với tỷ lệ engagement và độ tin cậy tốt hơn so với các mega influencers.</p>
        
        <h2>7. Privacy-First Marketing</h2>
        <p>Với các quy định về quyền riêng tư ngày càng nghiêm ngặt, marketers cần tìm cách tiếp cận khách hàng mà không vi phạm quyền riêng tư.</p>
        
        <h2>8. Augmented Reality (AR) Marketing</h2>
        <p>AR đang được tích hợp vào trải nghiệm mua sắm, cho phép khách hàng "thử" sản phẩm trước khi mua.</p>
        
        <h2>9. Sustainability Marketing</h2>
        <p>Người tiêu dùng ngày càng quan tâm đến tính bền vững. Các thương hiệu cần thể hiện cam kết với môi trường một cách chân thực.</p>
        
        <h2>10. Community-Led Growth</h2>
        <p>Xây dựng cộng đồng xung quanh thương hiệu đang trở thành chiến lược tăng trưởng quan trọng. Discord, Facebook Groups, và Telegram communities đang phát triển mạnh.</p>
        
        <h2>Kết luận</h2>
        <p>Năm 2026 hứa hẹn sẽ là một năm đầy thách thức và cơ hội cho các marketer. Những ai nắm bắt được các xu hướng này sẽ có lợi thế cạnh tranh đáng kể trong thị trường ngày càng khốc liệt.</p>
      `,
      tags: ['Digital Marketing', 'Xu hướng', 'AI', 'Social Media', '2026']
    },
    'facebook-ads-ngan-sach-nho': {
      id: 2,
      title: 'Hướng dẫn chạy quảng cáo Facebook hiệu quả với ngân sách nhỏ',
      excerpt: 'Bí quyết tối ưu chi phí quảng cáo Facebook, đạt ROAS cao ngay cả khi ngân sách hạn chế.',
      image: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=1200&q=80',
      category: 'Facebook',
      categorySlug: 'facebook',
      author: 'Trần Thị B',
      authorAvatar: '👩‍💼',
      authorBio: 'Facebook Ads Expert, đã quản lý $5M+ ngân sách quảng cáo',
      date: '05/02/2026',
      readTime: '12 phút',
      views: 1890,
      content: `
        <p>Nhiều doanh nghiệp nhỏ cho rằng họ không thể chạy quảng cáo Facebook hiệu quả vì ngân sách hạn chế. Điều này hoàn toàn sai! Bài viết này sẽ hướng dẫn bạn cách tối ưu từng đồng chi tiêu.</p>
        
        <h2>1. Xác định đúng mục tiêu chiến dịch</h2>
        <p>Với ngân sách nhỏ, bạn cần tập trung vào một mục tiêu cụ thể. Đừng cố gắng vừa tăng nhận diện thương hiệu vừa bán hàng cùng lúc.</p>
        <p>Nếu bạn mới bắt đầu, hãy chọn mục tiêu Traffic hoặc Engagement để thu thập data trước khi chuyển sang Conversions.</p>
        
        <h2>2. Targeting chính xác</h2>
        <p>Thay vì target rộng, hãy tạo các audience nhỏ nhưng chất lượng. Custom Audiences từ website visitors hoặc customer list thường cho kết quả tốt nhất.</p>
        <p>Sử dụng Lookalike Audiences 1% để tiếp cận những người có đặc điểm tương tự khách hàng hiện tại.</p>
        
        <h2>3. Creative là vua</h2>
        <p>Với ngân sách nhỏ, creative chất lượng là yếu tố quyết định. Đầu tư thời gian vào việc tạo ra những hình ảnh và video ấn tượng.</p>
        <p>Thử nghiệm nhiều format: single image, carousel, video, collection. Theo dõi và giữ lại những gì hoạt động tốt.</p>
        
        <h2>4. Tối ưu placement</h2>
        <p>Đừng để Facebook tự động chọn placement. Với ngân sách nhỏ, hãy chọn những placement có CTR cao nhất như Facebook Feed và Instagram Stories.</p>
        
        <h2>5. Chiến lược đấu thầu thông minh</h2>
        <p>Bắt đầu với Lowest Cost để học hỏi. Sau khi có data, chuyển sang Cost Cap để kiểm soát chi phí mỗi conversion.</p>
        
        <h2>6. Retargeting là chìa khóa</h2>
        <p>Retargeting những người đã tương tác với bạn thường có chi phí thấp hơn nhiều so với cold traffic. Đây là nơi ngân sách nhỏ có thể tạo ra kết quả lớn.</p>
        
        <h2>Kết luận</h2>
        <p>Chạy quảng cáo Facebook với ngân sách nhỏ hoàn toàn khả thi nếu bạn biết cách tối ưu. Hãy bắt đầu nhỏ, học hỏi từ data, và scale dần những gì hiệu quả.</p>
      `,
      tags: ['Facebook Ads', 'Quảng cáo', 'Ngân sách nhỏ', 'ROAS', 'Marketing']
    }
  };

  // Default content for slugs not in the data
  const defaultNews = {
    title: 'Bài viết',
    excerpt: 'Nội dung đang được cập nhật...',
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80',
    category: 'Tin tức',
    categorySlug: 'digital-marketing',
    author: 'ViSocial Team',
    authorAvatar: '👨‍💼',
    authorBio: 'Đội ngũ content ViSocial',
    date: '01/02/2026',
    readTime: '5 phút',
    views: 500,
    content: '<p>Nội dung đang được cập nhật. Vui lòng quay lại sau.</p>',
    tags: ['Marketing']
  };

  const article = newsData[slug] || { ...defaultNews, title: slug?.replace(/-/g, ' ') || 'Bài viết' };

  const relatedNews = [
    {
      id: 3,
      slug: 'reel-facebook-trieu-view',
      title: 'Cách tạo Reel Facebook triệu view trong 24 giờ',
      image: 'https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?auto=format&fit=crop&w=400&q=80',
      date: '03/02/2026'
    },
    {
      id: 4,
      slug: 'tiktok-shop-co-hoi-vang',
      title: 'TikTok Shop: Cơ hội vàng cho người bán hàng online',
      image: 'https://images.unsplash.com/photo-1596558450268-9c27524ba856?auto=format&fit=crop&w=400&q=80',
      date: '28/01/2026'
    },
    {
      id: 5,
      slug: 'content-marketing-nghe-thuat',
      title: 'Content Marketing: Nghệ thuật kể chuyện bán hàng',
      image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=400&q=80',
      date: '22/01/2026'
    }
  ];

  return (
    <>
      <Helmet>
        <title>{article.title} | Tin tức ViSocial</title>
        <meta name="description" content={article.excerpt} />
      </Helmet>

      <main className={styles.main}>
        {/* Hero */}
        <section className={styles.hero}>
          <div className={styles.heroImage}>
            <img src={article.image} alt={article.title} />
            <div className={styles.heroOverlay}></div>
          </div>
          <div className={styles.heroContent}>
            <div className={styles.container}>
              <motion.div 
                className={styles.heroText}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Link to={`/news/category/${article.categorySlug}`} className={styles.categoryBadge}>
                  {article.category}
                </Link>
                <h1>{article.title}</h1>
                <div className={styles.articleMeta}>
                  <div className={styles.authorInfo}>
                    <span className={styles.authorAvatar}>{article.authorAvatar}</span>
                    <span>{article.author}</span>
                  </div>
                  <span className={styles.metaDivider}>•</span>
                  <span>{article.date}</span>
                  <span className={styles.metaDivider}>•</span>
                  <span>{article.readTime} đọc</span>
                  <span className={styles.metaDivider}>•</span>
                  <span>👁️ {article.views?.toLocaleString()}</span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className={styles.contentSection}>
          <div className={styles.container}>
            <div className={styles.contentGrid}>
              {/* Article */}
              <motion.article 
                className={styles.article}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div 
                  className={styles.articleContent}
                  dangerouslySetInnerHTML={{ __html: article.content }}
                />

                {/* Tags */}
                <div className={styles.tags}>
                  <span className={styles.tagLabel}>Tags:</span>
                  {article.tags?.map((tag, index) => (
                    <Link key={index} to={`/news/tag/${tag.toLowerCase().replace(/\s/g, '-')}`} className={styles.tag}>
                      #{tag}
                    </Link>
                  ))}
                </div>

                {/* Share */}
                <div className={styles.shareSection}>
                  <span>Chia sẻ:</span>
                  <div className={styles.shareButtons}>
                    <button className={styles.shareFacebook}>
                      <i className="fab fa-facebook-f"></i>
                    </button>
                    <button className={styles.shareTwitter}>
                      <i className="fab fa-twitter"></i>
                    </button>
                    <button className={styles.shareLinkedin}>
                      <i className="fab fa-linkedin-in"></i>
                    </button>
                    <button className={styles.shareCopy}>
                      <i className="fas fa-link"></i>
                    </button>
                  </div>
                </div>

                {/* Author Box */}
                <div className={styles.authorBox}>
                  <div className={styles.authorBoxAvatar}>{article.authorAvatar}</div>
                  <div className={styles.authorBoxInfo}>
                    <h4>{article.author}</h4>
                    <p>{article.authorBio}</p>
                  </div>
                </div>
              </motion.article>

              {/* Sidebar */}
              <aside className={styles.sidebar}>
                {/* Related News */}
                <div className={styles.sidebarWidget}>
                  <h3>📰 Tin liên quan</h3>
                  <div className={styles.relatedList}>
                    {relatedNews.map((item) => (
                      <Link key={item.id} to={`/news/${item.slug}`} className={styles.relatedItem}>
                        <div className={styles.relatedImage}>
                          <img src={item.image} alt={item.title} />
                        </div>
                        <div className={styles.relatedContent}>
                          <h4>{item.title}</h4>
                          <span>{item.date}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Newsletter */}
                <div className={styles.sidebarWidget}>
                  <h3>📬 Đăng ký nhận tin</h3>
                  <p>Cập nhật tin tức marketing mới nhất</p>
                  <form className={styles.sidebarForm}>
                    <input type="email" placeholder="Email của bạn..." />
                    <button type="submit">Đăng ký</button>
                  </form>
                </div>

                {/* CTA */}
                <div className={styles.sidebarCta}>
                  <h3>🚀 Cần tư vấn?</h3>
                  <p>Liên hệ ngay để được hỗ trợ về chiến lược marketing</p>
                  <Link to="/contact" className={styles.ctaButton}>
                    Liên hệ ngay
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* More News */}
        <section className={styles.moreNewsSection}>
          <div className={styles.container}>
            <h2 className={styles.moreNewsTitle}>
              <span>📚</span> Có thể bạn quan tâm
            </h2>
            <div className={styles.moreNewsGrid}>
              {relatedNews.map((item) => (
                <Link key={item.id} to={`/news/${item.slug}`} className={styles.moreNewsCard}>
                  <div className={styles.moreNewsImage}>
                    <img src={item.image} alt={item.title} />
                  </div>
                  <div className={styles.moreNewsContent}>
                    <h3>{item.title}</h3>
                    <span>{item.date}</span>
                  </div>
                </Link>
              ))}
            </div>
            <div className={styles.backToNews}>
              <Link to="/news" className={styles.backButton}>
                ← Xem tất cả tin tức
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default NewsDetailPage;
