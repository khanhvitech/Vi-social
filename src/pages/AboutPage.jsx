import { Helmet } from 'react-helmet-async';
import { PageHeader } from '../components/layout';
import {
  AboutIntro,
  BrandStory,
  MVVSection,
  LeadershipTeam,
  TeamMembers,
  CaseStudies
} from '../components/about';
import { ContactSection } from '../components/home';

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>Giới thiệu - ViSocial</title>
        <meta 
          name="description" 
          content="Tìm hiểu về ViSocial - Đơn vị hàng đầu về Marketing Social Media tại Việt Nam. Sứ mệnh, tầm nhìn và đội ngũ chuyên gia của chúng tôi." 
        />
        <meta property="og:title" content="Giới thiệu - ViSocial" />
        <meta property="og:description" content="Tìm hiểu về ViSocial và đội ngũ chuyên gia Marketing của chúng tôi." />
        <meta property="og:type" content="website" />
      </Helmet>

      <PageHeader 
        title="Giới Thiệu" 
        subtitle="Đồng hành cùng doanh nghiệp Việt Nam trong hành trình chuyển đổi số"
      />
      
      <AboutIntro />
      <BrandStory />
      <MVVSection />
      <LeadershipTeam />
      <TeamMembers />
      <CaseStudies />
      <ContactSection />
    </>
  );
};

export default AboutPage;
