import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import {
  HeroSection,
  ServicesSection,
  StatsSection,
  ClientsSection,
  TestimonialsSection,
  BlogSection,
  EventsSection,
  TeamSection,
  ContactSection
} from '../components/home';
import { ConsultModal, FloatingSidebar } from '../components/ui';

const HomePage = () => {
  const [isConsultModalOpen, setIsConsultModalOpen] = useState(false);

  return (
    <>
      <Helmet>
        <title>ViSocial - Dịch Vụ Marketing Social Media Chuyên Nghiệp</title>
        <meta 
          name="description" 
          content="Đơn vị hàng đầu về Marketing Social Media tại Việt Nam. Dịch vụ Facebook, Zalo, đào tạo và phần mềm marketing. Đồng hành cùng 300+ khách hàng." 
        />
        <meta property="og:title" content="ViSocial - Dịch Vụ Marketing Social Media Chuyên Nghiệp" />
        <meta property="og:description" content="Đơn vị hàng đầu về Marketing Social Media tại Việt Nam." />
        <meta property="og:type" content="website" />
      </Helmet>

      <HeroSection onOpenConsult={() => setIsConsultModalOpen(true)} />
      <ServicesSection />
      <StatsSection />
      <ClientsSection />
      <TestimonialsSection />
      <BlogSection />
      <EventsSection />
      <TeamSection />
      <ContactSection />

      {/* Modal & Floating Sidebar */}
      <ConsultModal 
        isOpen={isConsultModalOpen} 
        onClose={() => setIsConsultModalOpen(false)} 
      />
      <FloatingSidebar onOpenConsult={() => setIsConsultModalOpen(true)} />
    </>
  );
};

export default HomePage;
