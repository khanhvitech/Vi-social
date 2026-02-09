import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import PageHeader from '../../components/layout/PageHeader';
import styles from './NewsPage.module.css';

const NewsPage = () => {
  const { category: urlCategory } = useParams();
  const [activeCategory, setActiveCategory] = useState(urlCategory || 'all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (urlCategory) {
      setActiveCategory(urlCategory);
    } else {
      setActiveCategory('all');
    }
  }, [urlCategory]);

  const categories = [
    { id: 'all', label: 'Tất cả', icon: '📰', count: 48 },
    { id: 'digital-marketing', label: 'Digital Marketing', icon: '🚀', count: 12 },
    { id: 'facebook', label: 'Facebook', icon: '👥', count: 10 },
    { id: 'zalo', label: 'Zalo', icon: '💬', count: 8 },
    { id: 'tiktok', label: 'TikTok', icon: '🎵', count: 10 },
    { id: 'youtube', label: 'Youtube', icon: '📺', count: 8 },
    { id: 'website', label: 'Website', icon: '🌐', count: 6 }
  ];

  const featuredNews = [
    {
      id: 1,
      slug: 'xu-huong-digital-marketing-2026',
      title: '10 Xu hướng Digital Marketing không thể bỏ lỡ năm 2026',
      excerpt: 'Khám phá những xu hướng marketing mới nhất sẽ định hình ngành trong năm tới, từ AI đến video ngắn.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
      category: 'digital-marketing',
      author: 'Nguyễn Văn A',
      authorAvatar: '👨‍💼',
      date: '08/02/2026',
      readTime: '8 phút',
      featured: true,
      views: 2450
    },
    {
      id: 2,
      slug: 'facebook-ads-ngan-sach-nho',
      title: 'Hướng dẫn chạy quảng cáo Facebook hiệu quả với ngân sách nhỏ',
      excerpt: 'Bí quyết tối ưu chi phí quảng cáo Facebook, đạt ROAS cao ngay cả khi ngân sách hạn chế.',
      image: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=800&q=80',
      category: 'facebook',
      author: 'Trần Thị B',
      authorAvatar: '👩‍💼',
      date: '05/02/2026',
      readTime: '12 phút',
      featured: true,
      views: 1890
    }
  ];

  const news = [
    {
      id: 3,
      slug: 'reel-facebook-trieu-view',
      title: 'Cách tạo Reel Facebook triệu view trong 24 giờ',
      excerpt: 'Công thức viral content đã được kiểm chứng bởi hàng nghìn creator.',
      image: 'https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?auto=format&fit=crop&w=600&q=80',
      category: 'facebook',
      author: 'Lê Văn C',
      date: '03/02/2026',
      readTime: '6 phút',
      views: 1234
    },
    {
      id: 4,
      slug: 'zalo-oa-huong-dan-a-z',
      title: 'Zalo OA: Tất cả những gì bạn cần biết để bắt đầu',
      excerpt: 'Hướng dẫn chi tiết từ A-Z về Zalo Official Account cho doanh nghiệp.',
      image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=600&q=80',
      category: 'zalo',
      author: 'Phạm Thị D',
      date: '01/02/2026',
      readTime: '10 phút',
      views: 987
    },
    {
      id: 5,
      slug: 'tiktok-shop-co-hoi-vang',
      title: 'TikTok Shop: Cơ hội vàng cho người bán hàng online',
      excerpt: 'Tìm hiểu cách kiếm tiền từ TikTok Shop và affiliate marketing.',
      image: 'https://images.unsplash.com/photo-1596558450268-9c27524ba856?auto=format&fit=crop&w=600&q=80',
      category: 'tiktok',
      author: 'Hoàng Văn E',
      date: '28/01/2026',
      readTime: '7 phút',
      views: 2100
    },
    {
      id: 6,
      slug: 'seo-youtube-top-tim-kiem',
      title: 'SEO Youtube: Cách đưa video lên top tìm kiếm',
      excerpt: 'Chiến lược SEO video hiệu quả giúp tăng view và subscriber.',
      image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=600&q=80',
      category: 'youtube',
      author: 'Nguyễn Thị F',
      date: '25/01/2026',
      readTime: '9 phút',
      views: 1567
    },
    {
      id: 7,
      slug: 'content-marketing-nghe-thuat',
      title: 'Content Marketing: Nghệ thuật kể chuyện bán hàng',
      excerpt: 'Làm sao để viết content thu hút và chuyển đổi khách hàng.',
      image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=600&q=80',
      category: 'digital-marketing',
      author: 'Trần Văn G',
      date: '22/01/2026',
      readTime: '8 phút',
      views: 890
    },
    {
      id: 8,
      slug: 'chatbot-zalo-tu-dong',
      title: 'Chatbot Zalo: Tự động hóa chăm sóc khách hàng',
      excerpt: 'Hướng dẫn xây dựng chatbot Zalo thông minh cho doanh nghiệp.',
      image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=600&q=80',
      category: 'zalo',
      author: 'Lê Thị H',
      date: '20/01/2026',
      readTime: '11 phút',
      views: 756
    },
    {
      id: 9,
      slug: 'thuat-toan-tiktok-bi-mat',
      title: 'Thuật toán TikTok For You: Bí mật đằng sau',
      excerpt: 'Hiểu cách thuật toán TikTok hoạt động để tối ưu content.',
      image: 'https://images.unsplash.com/photo-1611605698335-8b1569810432?auto=format&fit=crop&w=600&q=80',
      category: 'tiktok',
      author: 'Phạm Văn I',
      date: '18/01/2026',
      readTime: '6 phút',
      views: 1890
    },
    {
      id: 10,
      slug: 'facebook-pixel-cai-dat',
      title: 'Facebook Pixel: Hướng dẫn cài đặt và tối ưu',
      excerpt: 'Tất cả về Facebook Pixel và cách sử dụng để tracking hiệu quả.',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80',
      category: 'facebook',
      author: 'Hoàng Thị K',
      date: '15/01/2026',
      readTime: '10 phút',
      views: 1345
    },
    {
      id: 11,
      slug: 'youtube-shorts-tang-sub',
      title: 'Youtube Shorts: Cách tăng subscriber nhanh chóng',
      excerpt: 'Chiến lược sử dụng Shorts để phát triển kênh Youtube hiệu quả.',
      image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=600&q=80',
      category: 'youtube',
      author: 'Nguyễn Văn L',
      date: '12/01/2026',
      readTime: '7 phút',
      views: 1123
    },
    {
      id: 12,
      slug: 'ai-marketing-tuong-lai',
      title: 'AI trong Marketing: Tương lai đã đến',
      excerpt: 'Ứng dụng trí tuệ nhân tạo trong chiến lược marketing hiện đại.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80',
      category: 'digital-marketing',
      author: 'Trần Thị M',
      date: '10/01/2026',
      readTime: '9 phút',
      views: 2340
    }
  ];

  const allNews = [...featuredNews, ...news];
  
  const filteredNews = allNews.filter(item => {
    const matchCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       item.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  const getCategoryInfo = (catId) => categories.find(c => c.id === catId);

  return (
    <>
      <Helmet>
        <title>Tin tức Marketing | ViSocial</title>
        <meta name="description" content="Tin tức, xu hướng Digital Marketing mới nhất. Cập nhật chiến lược Facebook, Zalo, TikTok, Youtube hiệu quả." />
      </Helmet>

      <PageHeader 
        title="Tin tức Marketing"
        subtitle="Cập nhật tin tức, xu hướng và chiến lược marketing mới nhất"
        backgroundImage="https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1920&q=80"
      />

      <main>
        {/* Search & Filter Section */}
        <section className={styles.filterSection}>
          <div className={styles.container}>
            <div className={styles.searchBox}>
              <span className={styles.searchIcon}>🔍</span>
              <input 
                type="text"
                placeholder="Tìm kiếm tin tức..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className={styles.categoryTabs}>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className={`${styles.categoryTab} ${activeCategory === cat.id ? styles.active : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  <span className={styles.catIcon}>{cat.icon}</span>
                  <span className={styles.catLabel}>{cat.label}</span>
                  <span className={styles.catCount}>{cat.count}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured News */}
        {activeCategory === 'all' && searchTerm === '' && (
          <section className={styles.featuredSection}>
            <div className={styles.container}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.titleIcon}>🔥</span>
                Tin nổi bật
              </h2>
              <div className={styles.featuredGrid}>
                {featuredNews.map((item, index) => (
                  <motion.article 
                    key={item.id}
                    className={styles.featuredCard}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link to={`/news/${item.slug}`} className={styles.featuredImage}>
                      <img src={item.image} alt={item.title} />
                      <span className={styles.featuredBadge}>Hot</span>
                    </Link>
                    <div className={styles.featuredContent}>
                      <div className={styles.postMeta}>
                        <span className={styles.postCategory}>
                          {getCategoryInfo(item.category)?.icon} {getCategoryInfo(item.category)?.label}
                        </span>
                        <span className={styles.postDate}>{item.date}</span>
                      </div>
                      <h3><Link to={`/news/${item.slug}`}>{item.title}</Link></h3>
                      <p>{item.excerpt}</p>
                      <div className={styles.postFooter}>
                        <div className={styles.postAuthor}>
                          <span className={styles.authorAvatar}>{item.authorAvatar}</span>
                          <span>{item.author}</span>
                        </div>
                        <div className={styles.postStats}>
                          <span className={styles.readTime}>📖 {item.readTime}</span>
                          <span className={styles.views}>👁️ {item.views.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* All News */}
        <section className={styles.newsSection}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>
              <span className={styles.titleIcon}>📰</span>
              {activeCategory === 'all' ? 'Tất cả tin tức' : getCategoryInfo(activeCategory)?.label}
              <span className={styles.newsCount}>({filteredNews.length} bài)</span>
            </h2>

            {filteredNews.length > 0 ? (
              <div className={styles.newsGrid}>
                {filteredNews.filter(p => !p.featured || activeCategory !== 'all' || searchTerm !== '').map((item, index) => (
                  <motion.article 
                    key={item.id}
                    className={styles.newsCard}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link to={`/news/${item.slug}`} className={styles.newsImage}>
                      <img src={item.image} alt={item.title} />
                      <span className={styles.newsCategoryBadge}>
                        {getCategoryInfo(item.category)?.icon}
                      </span>
                    </Link>
                    <div className={styles.newsContent}>
                      <div className={styles.postMeta}>
                        <span className={styles.postDate}>{item.date}</span>
                        <span className={styles.readTime}>{item.readTime}</span>
                      </div>
                      <h3><Link to={`/news/${item.slug}`}>{item.title}</Link></h3>
                      <p>{item.excerpt}</p>
                      <div className={styles.newsFooter}>
                        <span className={styles.views}>👁️ {item.views?.toLocaleString() || '0'}</span>
                        <Link to={`/news/${item.slug}`} className={styles.readMore}>
                          Đọc tiếp →
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            ) : (
              <div className={styles.noResults}>
                <span>🔍</span>
                <h3>Không tìm thấy tin tức</h3>
                <p>Thử tìm kiếm với từ khóa khác hoặc chọn danh mục khác</p>
              </div>
            )}

            {/* Load More */}
            {filteredNews.length > 0 && (
              <div className={styles.loadMore}>
                <button className={styles.loadMoreBtn}>
                  Xem thêm tin tức
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Newsletter Section */}
        <section className={styles.newsletterSection}>
          <div className={styles.container}>
            <motion.div 
              className={styles.newsletterCard}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className={styles.newsletterContent}>
                <span className={styles.newsletterIcon}>📬</span>
                <h2>Đăng ký nhận tin mới</h2>
                <p>Cập nhật tin tức marketing mới nhất mỗi tuần</p>
                <form className={styles.newsletterForm}>
                  <input type="email" placeholder="Email của bạn..." />
                  <button type="submit">Đăng ký</button>
                </form>
                <span className={styles.newsletterNote}>🔒 Chúng tôi tôn trọng quyền riêng tư của bạn</span>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
};

export default NewsPage;
