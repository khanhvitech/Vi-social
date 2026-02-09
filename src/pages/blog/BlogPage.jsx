import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import PageHeader from '../../components/layout/PageHeader';
import styles from './BlogPage.module.css';

const BlogPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', label: 'Tất cả', icon: '📚', count: 45 },
    { id: 'digital-marketing', label: 'Digital Marketing', icon: '🚀', count: 12 },
    { id: 'facebook', label: 'Facebook', icon: '👥', count: 10 },
    { id: 'zalo', label: 'Zalo', icon: '💬', count: 8 },
    { id: 'tiktok', label: 'TikTok', icon: '🎵', count: 9 },
    { id: 'youtube', label: 'Youtube', icon: '📺', count: 6 }
  ];

  const featuredPosts = [
    {
      id: 1,
      title: '10 Xu hướng Digital Marketing không thể bỏ lỡ năm 2026',
      excerpt: 'Khám phá những xu hướng marketing mới nhất sẽ định hình ngành trong năm tới, từ AI đến video ngắn.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
      category: 'digital-marketing',
      author: 'Nguyễn Văn A',
      authorAvatar: '👨‍💼',
      date: '08/02/2026',
      readTime: '8 phút',
      featured: true
    },
    {
      id: 2,
      title: 'Hướng dẫn chạy quảng cáo Facebook hiệu quả với ngân sách nhỏ',
      excerpt: 'Bí quyết tối ưu chi phí quảng cáo Facebook, đạt ROAS cao ngay cả khi ngân sách hạn chế.',
      image: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=800&q=80',
      category: 'facebook',
      author: 'Trần Thị B',
      authorAvatar: '👩‍💼',
      date: '05/02/2026',
      readTime: '12 phút',
      featured: true
    }
  ];

  const posts = [
    {
      id: 3,
      title: 'Cách tạo Reel Facebook triệu view trong 24 giờ',
      excerpt: 'Công thức viral content đã được kiểm chứng bởi hàng nghìn creator.',
      image: 'https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?auto=format&fit=crop&w=600&q=80',
      category: 'facebook',
      author: 'Lê Văn C',
      date: '03/02/2026',
      readTime: '6 phút'
    },
    {
      id: 4,
      title: 'Zalo OA: Tất cả những gì bạn cần biết để bắt đầu',
      excerpt: 'Hướng dẫn chi tiết từ A-Z về Zalo Official Account cho doanh nghiệp.',
      image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=600&q=80',
      category: 'zalo',
      author: 'Phạm Thị D',
      date: '01/02/2026',
      readTime: '10 phút'
    },
    {
      id: 5,
      title: 'TikTok Shop: Cơ hội vàng cho người bán hàng online',
      excerpt: 'Tìm hiểu cách kiếm tiền từ TikTok Shop và affiliate marketing.',
      image: 'https://images.unsplash.com/photo-1596558450268-9c27524ba856?auto=format&fit=crop&w=600&q=80',
      category: 'tiktok',
      author: 'Hoàng Văn E',
      date: '28/01/2026',
      readTime: '7 phút'
    },
    {
      id: 6,
      title: 'SEO Youtube: Cách đưa video lên top tìm kiếm',
      excerpt: 'Chiến lược SEO video hiệu quả giúp tăng view và subscriber.',
      image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=600&q=80',
      category: 'youtube',
      author: 'Nguyễn Thị F',
      date: '25/01/2026',
      readTime: '9 phút'
    },
    {
      id: 7,
      title: 'Content Marketing: Nghệ thuật kể chuyện bán hàng',
      excerpt: 'Làm sao để viết content thu hút và chuyển đổi khách hàng.',
      image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=600&q=80',
      category: 'digital-marketing',
      author: 'Trần Văn G',
      date: '22/01/2026',
      readTime: '8 phút'
    },
    {
      id: 8,
      title: 'Chatbot Zalo: Tự động hóa chăm sóc khách hàng',
      excerpt: 'Hướng dẫn xây dựng chatbot Zalo thông minh cho doanh nghiệp.',
      image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=600&q=80',
      category: 'zalo',
      author: 'Lê Thị H',
      date: '20/01/2026',
      readTime: '11 phút'
    },
    {
      id: 9,
      title: 'Thuật toán TikTok For You: Bí mật đằng sau',
      excerpt: 'Hiểu cách thuật toán TikTok hoạt động để tối ưu content.',
      image: 'https://images.unsplash.com/photo-1611605698335-8b1569810432?auto=format&fit=crop&w=600&q=80',
      category: 'tiktok',
      author: 'Phạm Văn I',
      date: '18/01/2026',
      readTime: '6 phút'
    },
    {
      id: 10,
      title: 'Facebook Pixel: Hướng dẫn cài đặt và tối ưu',
      excerpt: 'Tất cả về Facebook Pixel và cách sử dụng để tracking hiệu quả.',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80',
      category: 'facebook',
      author: 'Hoàng Thị K',
      date: '15/01/2026',
      readTime: '10 phút'
    }
  ];

  const allPosts = [...featuredPosts, ...posts];
  
  const filteredPosts = allPosts.filter(post => {
    const matchCategory = activeCategory === 'all' || post.category === activeCategory;
    const matchSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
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
        backgroundImage="https://images.unsplash.com/photo-1432821596592-e2c18b78144f?auto=format&fit=crop&w=1920&q=80"
      />

      <main>
        {/* Search & Filter Section */}
        <section className={styles.filterSection}>
          <div className={styles.container}>
            <div className={styles.searchBox}>
              <span className={styles.searchIcon}>🔍</span>
              <input 
                type="text"
                placeholder="Tìm kiếm bài viết..."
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

        {/* Featured Posts */}
        {activeCategory === 'all' && searchTerm === '' && (
          <section className={styles.featuredSection}>
            <div className={styles.container}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.titleIcon}>⭐</span>
                Bài viết nổi bật
              </h2>
              <div className={styles.featuredGrid}>
                {featuredPosts.map((post, index) => (
                  <motion.article 
                    key={post.id}
                    className={styles.featuredCard}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className={styles.featuredImage}>
                      <img src={post.image} alt={post.title} />
                      <span className={styles.featuredBadge}>Featured</span>
                    </div>
                    <div className={styles.featuredContent}>
                      <div className={styles.postMeta}>
                        <span className={styles.postCategory}>
                          {getCategoryInfo(post.category)?.icon} {getCategoryInfo(post.category)?.label}
                        </span>
                        <span className={styles.postDate}>{post.date}</span>
                      </div>
                      <h3><Link to={`/blog/${post.id}`}>{post.title}</Link></h3>
                      <p>{post.excerpt}</p>
                      <div className={styles.postFooter}>
                        <div className={styles.postAuthor}>
                          <span className={styles.authorAvatar}>{post.authorAvatar}</span>
                          <span>{post.author}</span>
                        </div>
                        <span className={styles.readTime}>📖 {post.readTime}</span>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* All Posts */}
        <section className={styles.postsSection}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>
              <span className={styles.titleIcon}>📝</span>
              {activeCategory === 'all' ? 'Tất cả bài viết' : getCategoryInfo(activeCategory)?.label}
              <span className={styles.postCount}>({filteredPosts.length} bài)</span>
            </h2>

            {filteredPosts.length > 0 ? (
              <div className={styles.postsGrid}>
                {filteredPosts.filter(p => !p.featured || activeCategory !== 'all' || searchTerm !== '').map((post, index) => (
                  <motion.article 
                    key={post.id}
                    className={styles.postCard}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <div className={styles.postImage}>
                      <img src={post.image} alt={post.title} />
                      <span className={styles.postCategoryBadge}>
                        {getCategoryInfo(post.category)?.icon}
                      </span>
                    </div>
                    <div className={styles.postContent}>
                      <div className={styles.postMeta}>
                        <span className={styles.postDate}>{post.date}</span>
                        <span className={styles.readTime}>{post.readTime}</span>
                      </div>
                      <h3><Link to={`/blog/${post.id}`}>{post.title}</Link></h3>
                      <p>{post.excerpt}</p>
                      <Link to={`/blog/${post.id}`} className={styles.readMore}>
                        Đọc tiếp →
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </div>
            ) : (
              <div className={styles.noResults}>
                <span>🔍</span>
                <h3>Không tìm thấy bài viết</h3>
                <p>Thử tìm kiếm với từ khóa khác hoặc chọn danh mục khác</p>
              </div>
            )}

            {/* Load More */}
            {filteredPosts.length > 0 && (
              <div className={styles.loadMore}>
                <button className={styles.loadMoreBtn}>
                  Xem thêm bài viết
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
                <h2>Đăng ký nhận bài viết mới</h2>
                <p>Cập nhật kiến thức marketing mới nhất mỗi tuần</p>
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

export default BlogPage;
