import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import PageHeader from '../../components/layout/PageHeader';
import { Button, Input } from '../../components/ui';
import styles from './CareersPage.module.css';

const jobs = [
  {
    id: 1,
    title: 'Marketing Executive (Facebook)',
    department: 'Marketing',
    type: 'Full-time',
    location: 'Hà Nội',
    salary: '10 - 15 triệu',
    deadline: '28/02/2026',
    description: 'Triển khai và quản lý các chiến dịch Marketing Facebook cho khách hàng',
    requirements: [
      'Tốt nghiệp Đại học chuyên ngành Marketing, Truyền thông hoặc liên quan',
      '1-2 năm kinh nghiệm Facebook Marketing',
      'Thành thạo Facebook Ads, Analytics',
      'Kỹ năng giao tiếp và làm việc nhóm tốt'
    ],
    benefits: [
      'Lương cạnh tranh + thưởng KPI hấp dẫn',
      'Đào tạo chuyên sâu về Marketing',
      'Môi trường làm việc năng động, sáng tạo',
      'Cơ hội thăng tiến rõ ràng'
    ]
  },
  {
    id: 2,
    title: 'Content Creator',
    department: 'Content',
    type: 'Full-time',
    location: 'Hà Nội',
    salary: '8 - 12 triệu',
    deadline: '15/03/2026',
    description: 'Sáng tạo nội dung cho các nền tảng Social Media',
    requirements: [
      'Đam mê sáng tạo nội dung và Social Media',
      'Có khả năng viết lách tốt, sáng tạo',
      'Biết sử dụng Canva, Capcut hoặc công cụ thiết kế',
      'Ưu tiên có kinh nghiệm làm video ngắn'
    ],
    benefits: [
      'Lương cạnh tranh + thưởng content viral',
      'Được đào tạo về xu hướng content mới nhất',
      'Môi trường sáng tạo, tự do ý tưởng',
      'Team building hàng tháng'
    ]
  },
  {
    id: 3,
    title: 'Chuyên viên Zalo Marketing',
    department: 'Marketing',
    type: 'Full-time',
    location: 'Hà Nội / Remote',
    salary: '12 - 18 triệu',
    deadline: '20/02/2026',
    description: 'Phát triển và triển khai chiến lược Marketing trên nền tảng Zalo',
    requirements: [
      '2+ năm kinh nghiệm Marketing Zalo',
      'Hiểu biết sâu về Zalo OA, Zalo Ads',
      'Có kinh nghiệm xây dựng và quản lý Group Zalo',
      'Kỹ năng phân tích và báo cáo'
    ],
    benefits: [
      'Lương thỏa thuận theo năng lực',
      'Hỗ trợ Remote 2 ngày/tuần',
      'Thưởng dự án hấp dẫn',
      'Bảo hiểm sức khỏe cao cấp'
    ]
  },
  {
    id: 4,
    title: 'Giảng viên Digital Marketing',
    department: 'Đào tạo',
    type: 'Part-time',
    location: 'Hà Nội',
    salary: 'Thỏa thuận',
    deadline: '30/03/2026',
    description: 'Giảng dạy các khóa học về Digital Marketing và Social Media',
    requirements: [
      '5+ năm kinh nghiệm thực chiến Digital Marketing',
      'Có kinh nghiệm đào tạo hoặc chia sẻ kiến thức',
      'Kỹ năng thuyết trình và truyền đạt xuất sắc',
      'Ưu tiên có chứng chỉ Google, Facebook Blueprint'
    ],
    benefits: [
      'Thu nhập hấp dẫn theo buổi giảng',
      'Xây dựng thương hiệu cá nhân',
      'Mở rộng network trong ngành',
      'Thời gian linh hoạt'
    ]
  }
];

const CareersPage = () => {
  const [selectedJob, setSelectedJob] = useState(null);
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    cv: null,
    message: ''
  });

  const handleApply = (job) => {
    setSelectedJob(job);
    setFormData(prev => ({ ...prev, position: job.title }));
    setShowApplyForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Đã gửi đơn ứng tuyển thành công! Chúng tôi sẽ liên hệ với bạn sớm nhất.');
    setShowApplyForm(false);
    setSelectedJob(null);
  };

  return (
    <>
      <Helmet>
        <title>Tuyển Dụng - ViSocial</title>
        <meta name="description" content="Gia nhập đội ngũ ViSocial - Cơ hội nghề nghiệp hấp dẫn trong lĩnh vực Marketing Social Media." />
      </Helmet>

      <PageHeader 
        title="Tuyển Dụng" 
        subtitle="Gia nhập đội ngũ chuyên gia Marketing Social Media hàng đầu" 
      />

      <section className={styles.careers}>
        <div className={styles.container}>
          {/* Why Join Us */}
          <div className={styles.whyJoin}>
            <h2>Tại sao chọn ViSocial?</h2>
            <div className={styles.benefitsGrid}>
              <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}>💰</div>
                <h4>Thu nhập hấp dẫn</h4>
                <p>Lương cạnh tranh, thưởng KPI và dự án</p>
              </div>
              <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}>📚</div>
                <h4>Đào tạo liên tục</h4>
                <p>Cập nhật kiến thức mới nhất về Marketing</p>
              </div>
              <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}>🚀</div>
                <h4>Cơ hội thăng tiến</h4>
                <p>Lộ trình phát triển rõ ràng</p>
              </div>
              <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}>🎉</div>
                <h4>Môi trường năng động</h4>
                <p>Team trẻ, sáng tạo, hoạt động team building</p>
              </div>
            </div>
          </div>

          {/* Job Listings */}
          <div className={styles.jobSection}>
            <h2>Vị trí đang tuyển</h2>
            <div className={styles.jobList}>
              {jobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  className={styles.jobCard}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className={styles.jobHeader}>
                    <div>
                      <h3 className={styles.jobTitle}>{job.title}</h3>
                      <div className={styles.jobMeta}>
                        <span className={styles.department}>{job.department}</span>
                        <span>{job.type}</span>
                        <span>{job.location}</span>
                      </div>
                    </div>
                    <div className={styles.jobSalary}>{job.salary}</div>
                  </div>
                  
                  <p className={styles.jobDesc}>{job.description}</p>
                  
                  <div className={styles.jobDetails}>
                    <div className={styles.detailSection}>
                      <h5>Yêu cầu:</h5>
                      <ul>
                        {job.requirements.map((req, i) => (
                          <li key={i}>{req}</li>
                        ))}
                      </ul>
                    </div>
                    <div className={styles.detailSection}>
                      <h5>Quyền lợi:</h5>
                      <ul>
                        {job.benefits.map((ben, i) => (
                          <li key={i}>{ben}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <div className={styles.jobFooter}>
                    <span className={styles.deadline}>Hạn nộp: {job.deadline}</span>
                    <Button variant="primary" onClick={() => handleApply(job)}>
                      Ứng tuyển ngay
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* General Apply */}
          <div className={styles.generalApply}>
            <h3>Không tìm thấy vị trí phù hợp?</h3>
            <p>Gửi CV của bạn, chúng tôi sẽ liên hệ khi có vị trí thích hợp!</p>
            <Button variant="outline" onClick={() => setShowApplyForm(true)}>
              Gửi CV ứng tuyển chung
            </Button>
          </div>
        </div>
      </section>

      {/* Apply Modal */}
      {showApplyForm && (
        <div className={styles.modalOverlay} onClick={() => setShowApplyForm(false)}>
          <motion.div 
            className={styles.modal}
            onClick={e => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <button className={styles.closeBtn} onClick={() => setShowApplyForm(false)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            </button>
            
            <h3>Ứng tuyển {selectedJob?.title || 'vị trí'}</h3>
            
            <form onSubmit={handleSubmit} className={styles.applyForm}>
              <Input
                label="Họ và tên *"
                name="name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
              <Input
                label="Email *"
                type="email"
                name="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
              <Input
                label="Số điện thoại *"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                required
              />
              <div className={styles.fileInput}>
                <label>CV / Portfolio *</label>
                <input type="file" accept=".pdf,.doc,.docx" required />
              </div>
              <div className={styles.textareaWrapper}>
                <label>Giới thiệu bản thân</label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Chia sẻ về kinh nghiệm và lý do bạn muốn ứng tuyển..."
                />
              </div>
              <Button type="submit" variant="primary" fullWidth>
                Gửi đơn ứng tuyển
              </Button>
            </form>
          </motion.div>
        </div>
      )}
    </>
  );
};

export default CareersPage;
