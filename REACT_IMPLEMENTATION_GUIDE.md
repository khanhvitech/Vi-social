# VISOCIAL WEBSITE - REACT IMPLEMENTATION GUIDE

## PROJECT OVERVIEW

Build a modern, responsive marketing website for ViSocial - a Vietnamese social media marketing company. The website should be built using React with a component-based architecture, featuring smooth animations, responsive design, and interactive elements.

## BRAND IDENTITY

### Logo
- Use the provided logo image (circular design with orange-yellow-blue gradient, white "V" symbol)
- Logo colors: Orange (#FF6B35), Yellow (#FFB627), Blue (#1E5BA8)

### Color Palette
```
Primary Colors:
- Orange: #FF6B35
- Yellow: #FFB627
- Blue: #1E5BA8
- Dark Blue: #0A2647

Secondary Colors:
- Gray-100: #F7F7F7
- Gray-200: #E5E7EB
- Gray-600: #4B5563
- Gray-800: #1F2937
- White: #FFFFFF

Gradients:
- Primary Gradient: linear-gradient(135deg, #FF6B35 0%, #FFB627 50%, #1E5BA8 100%)
- Overlay Gradient: linear-gradient(135deg, rgba(255,107,53,0.9) 0%, rgba(255,182,39,0.9) 50%, rgba(30,91,168,0.9) 100%)
```

## TECHNOLOGY STACK

### Required Dependencies
```json
{
  "react": "^18.x",
  "react-dom": "^18.x",
  "react-router-dom": "^6.x",
  "framer-motion": "^10.x" // for animations
}
```

### Styling
- Use CSS Modules or Styled Components
- Implement responsive design (mobile-first approach)
- Support breakpoints: 480px, 768px, 1024px, 1200px

## WEBSITE STRUCTURE

### Pages
1. Home Page (/)
2. About Page (/about)
3. Services Pages (future)
4. Blog Page (future)
5. Contact Page (future)

## COMPONENT ARCHITECTURE

### 1. LAYOUT COMPONENTS

#### Header Component
**File**: `components/Header.jsx`

**Props**: None

**Features**:
- Fixed position, sticky behavior on scroll
- Logo + company name on the left
- Desktop: Horizontal navigation menu
- Mobile: Hamburger menu (toggle)
- Active link highlighting based on scroll position
- Smooth hide/show on scroll (hide when scrolling down, show when scrolling up)

**Navigation Structure**:
```
- Trang chủ (Home)
- Giới thiệu (About) [Dropdown]
  - Về chúng tôi
  - Đội ngũ nhân sự
  - Tuyển dụng
  - Cảm nhận học viên
- Dịch vụ Marketing Social [Dropdown]
  - Dịch vụ Facebook
  - Dịch vụ Zalo
  - Dịch vụ khác
- Phần mềm Marketing Social [Dropdown]
  - Phần mềm Marketing Facebook
  - Phần mềm Marketing Zalo
  - Phần mềm Data Maps
  - Phần mềm Marketing TikTok
  - Phần mềm Marketing Instagram
  - Phần mềm Marketing X
  - Phần mềm Marketing Youtube
- Đào tạo [Dropdown]
  - Đào tạo xây Page Reel Triệu View
  - Đào tạo Ads Facebook
  - Page vệ tinh
- Kiến thức [Dropdown]
  - Digital Marketing
  - Facebook
  - Zalo
  - TikTok
  - Youtube
  - Website
- Liên hệ (Contact)
```

**Styling**:
- White background with subtle shadow
- Height: 80px
- Logo size: 50px
- Transition: all 0.3s ease
- Mobile: Full-width overlay menu

#### Footer Component
**File**: `components/Footer.jsx`

**Props**: None

**Structure**:
- 5 columns layout (desktop), stack on mobile
- Column 1 (2x width): Logo, description, tax code, social links
- Column 2: Giới thiệu links
- Column 3: Dịch vụ links
- Column 4: Đào tạo links
- Column 5: Kiến thức links
- Bottom section: Contact info (phone, email) + Copyright

**Styling**:
- Background: Dark Blue (#0A2647)
- Text color: White
- Social icons: Circular, hover effect (orange background)

### 2. HOME PAGE COMPONENTS

#### Hero Section
**File**: `components/home/HeroSection.jsx`

**Features**:
- Full viewport height (100vh)
- Gradient background (orange → yellow → blue)
- Overlay with pattern
- Centered content with fade-in animation

**Content**:
- Main title: "Giải Pháp Marketing Social Media Toàn Diện"
- Subtitle: "Đồng hành cùng 300+ khách hàng chinh phục mục tiêu kinh doanh"
- Two CTA buttons:
  - Primary: "Khám phá dịch vụ" (white bg, orange text)
  - Secondary: "Tư vấn miễn phí" (transparent bg, white border)

**Animation**:
- Title: Fade in from bottom with 0.3s delay
- Subtitle: Fade in from bottom with 0.5s delay
- Buttons: Fade in from bottom with 0.7s delay

#### Services Section
**File**: `components/home/ServicesSection.jsx`

**Data Structure**:
```javascript
const services = [
  {
    id: 1,
    icon: "fa-facebook-f",
    iconColor: "gradient-primary",
    title: "Dịch vụ Facebook",
    items: [
      "Tạo Fanpage chuẩn SEO",
      "Xây Fanpage triệu view",
      "Chăm sóc Fanpage chuyên nghiệp",
      "Hệ thống Fanpage vệ tinh",
      "Seeding, đánh giá Fanpage",
      "Lên tích xanh Facebook",
      "Xây Group Facebook"
    ],
    link: "#service-facebook"
  },
  {
    id: 2,
    icon: "fa-comments",
    iconColor: "blue-gradient",
    title: "Dịch vụ Zalo",
    items: [
      "Marketing nhóm Zalo Full 1000 thành viên",
      "Chăm sóc nhóm Zalo tương tác",
      "Kéo thành viên chất lượng cao",
      "Tối ưu engagement nhóm"
    ],
    link: "#service-zalo"
  },
  {
    id: 3,
    icon: "fa-chart-line",
    iconColor: "purple-gradient",
    title: "Dịch vụ khác",
    items: [
      "Seeding, tăng mắt livestream MXH",
      "Tạo, seeding Google Map",
      "Tăng đánh giá Google Map",
      "Tối ưu Local SEO"
    ],
    link: "#service-other"
  },
  {
    id: 4,
    icon: "fa-graduation-cap",
    iconColor: "pink-gradient",
    title: "Đào tạo",
    items: [
      "Đào tạo xây Page Reel Triệu View",
      "Đào tạo Ads Facebook chuyên sâu",
      "Chiến lược Page vệ tinh",
      "Tư vấn 1-1 với chuyên gia"
    ],
    link: "#training"
  }
]
```

**Layout**:
- Grid: 4 columns (desktop), 2 columns (tablet), 1 column (mobile)
- Gap: 30px
- Section padding: 80px vertical

**Service Card Styling**:
- White background
- Padding: 40px 30px
- Border radius: 15px
- Hover: Lift up 10px, shadow increase, orange border
- Icon: 80px circle, gradient background
- Title: 24px, bold
- List items: Checkmark bullets (orange), 8px padding
- Link: Orange color, arrow icon, hover increases gap

**Animation**:
- Cards fade in from bottom when scrolling into view
- Stagger animation: 0.1s delay between each card

#### Stats Section
**File**: `components/home/StatsSection.jsx`

**Data Structure**:
```javascript
const stats = [
  { number: 300, label: "Khách hàng triển khai dịch vụ" },
  { number: 50000, label: "Thành viên Zalo Group" },
  { number: 500, label: "Fanpage vệ tinh" },
  { number: 100, label: "Page đạt triệu view Reels" },
  { number: 200, label: "Google Map Local SEO" },
  { number: 3000, label: "Học viên đào tạo" },
  { number: 500000, label: "Bài seeding thực chiến" },
  { number: 30, label: "Nhân sự vận hành & Chuyên gia" }
]
```

**Features**:
- Gradient background (orange → yellow → blue)
- White text
- Counter animation: Numbers count from 0 to target when section comes into view
- Grid layout: 4 columns (desktop), 2 columns (mobile)

**Styling**:
- Number font size: 48px, bold
- Label font size: 16px, opacity 0.9
- Center aligned

#### Clients Section
**File**: `components/home/ClientsSection.jsx`

**Content**:
- Title: "Khách Hàng Tiêu Biểu"
- Subtitle: "Chúng tôi đã giúp 100+ thương hiệu..."
- Logo grid: 8 placeholders (replace with actual client logos)

**Layout**:
- Grid: auto-fit, min 150px per logo
- Gap: 30px
- Center aligned logos

**Logo Container**:
- Height: 100px
- Background: light gray
- Border radius: 10px
- Hover: Scale 1.05, darker background

#### Testimonials Section
**File**: `components/home/TestimonialsSection.jsx`

**Data Structure**:
```javascript
const testimonials = [
  {
    id: 1,
    text: "Dịch vụ chuyên nghiệp, hiệu quả vượt mong đợi...",
    author: "Nguyễn Văn A",
    position: "CEO - Công ty ABC",
    avatar: "KH"
  },
  // ... 2 more testimonials
]
```

**Features**:
- Carousel with 3 cards visible (desktop), 1 card (mobile)
- Auto-play: Move every 5 seconds
- Manual controls: Previous/Next buttons
- Infinite loop

**Card Styling**:
- White background
- Padding: 40px
- Border radius: 15px
- Shadow on hover
- Quote text: Italic, gray-600
- Avatar: Circular, gradient background, 60px
- Author name: Bold, gray-800
- Position: Small, gray-600

#### Blog Section
**File**: `components/home/BlogSection.jsx`

**Data Structure**:
```javascript
const blogPosts = [
  {
    id: 1,
    image: "placeholder-url",
    date: "15/01/2025",
    category: "Facebook Marketing",
    title: "Bí quyết xây dựng Fanpage triệu view trong 30 ngày",
    excerpt: "Khám phá chiến lược...",
    link: "#"
  },
  // ... 3 more posts
]
```

**Layout**:
- Grid: 4 columns (desktop), 2 columns (tablet), 1 column (mobile)
- Card hover: Lift up, shadow increase, image scale 1.1

**Card Structure**:
- Image container: 200px height, overflow hidden
- Content padding: 25px
- Meta: Date + Category icons
- Title: 20px, 2-line clamp
- Excerpt: Gray-600, 3-line clamp
- Read more link: Orange, arrow icon

#### Events Section
**File**: `components/home/EventsSection.jsx`

**Features**:
- Grid gallery: 4 images
- Image hover: Scale 1.1
- Border radius: 15px
- Height: 250px per image

#### Team Section
**File**: `components/home/TeamSection.jsx`

**Data Structure**:
```javascript
const teamMembers = [
  {
    id: 1,
    name: "Nguyễn Văn Đạt",
    role: "CEO & Founder",
    image: "placeholder-url",
    social: {
      facebook: "#",
      linkedin: "#"
    }
  },
  // ... 3 more members
]
```

**Layout**:
- Grid: 4 columns
- Member card: Center aligned

**Card Styling**:
- Image: 200px circle, 5px gray border
- Hover: Orange border, scale 1.05
- Name: 22px, bold
- Role: Gray-600
- Social icons: Circular, gray background, orange on hover

#### Contact Section
**File**: `components/home/ContactSection.jsx`

**Layout**:
- Two columns: Info (left) + Form (right)
- Stack on mobile

**Left Column**:
- Title
- Subtitle
- Two leader images (150x150, rounded)

**Right Column - Form Fields**:
```
- Họ và tên (required)
- Số điện thoại (required)
- Email (required)
- Mong muốn tư vấn gì? (textarea, required)
- Submit button: "Gửi thông tin"
```

**Form Styling**:
- White background
- Padding: 40px
- Border radius: 15px
- Shadow
- Input border: 2px gray-200
- Focus: Orange border
- Button: Full width, primary orange

### 3. ABOUT PAGE COMPONENTS

#### Page Header
**File**: `components/PageHeader.jsx`

**Props**:
```javascript
{
  title: string,
  subtitle: string
}
```

**Styling**:
- Height: 400px
- Gradient background
- Centered text
- Overlay with opacity 0.3

#### About Intro
**File**: `components/about/AboutIntro.jsx`

**Layout**:
- Two columns: Text (left) + Image (right)
- 3 paragraphs of intro text

**Styling**:
- Image: Rounded 20px, shadow
- Text: Line height 1.8

#### Brand Story
**File**: `components/about/BrandStory.jsx`

**Content**:
- Title: "Câu Chuyện Thương Hiệu"
- 3 paragraphs
- Max width: 900px, centered

**Background**: Light gray

#### Mission Vision Values
**File**: `components/about/MVVSection.jsx`

**Data Structure**:
```javascript
const mvv = [
  {
    icon: "fa-bullseye",
    title: "Sứ Mệnh",
    content: "Đồng hành cùng doanh nghiệp..."
  },
  {
    icon: "fa-eye",
    title: "Tầm Nhìn",
    content: "Trở thành đơn vị hàng đầu..."
  },
  {
    icon: "fa-gem",
    title: "Giá Trị Cốt Lõi",
    items: [
      "Chuyên nghiệp: Làm việc với tinh thần...",
      "Sáng tạo: Luôn đổi mới...",
      // ... 3 more
    ]
  }
]
```

**Layout**:
- 3 columns (desktop), 1 column (mobile)
- Gradient background
- Cards: White/semi-transparent

**Card Styling**:
- Icon: 80px circle, gradient
- Hover: Lift up, full white background

#### Leadership Team
**File**: `components/about/LeadershipTeam.jsx`

**Data Structure**:
```javascript
const leaders = [
  {
    id: 1,
    name: "Nguyễn Văn Đạt",
    role: "CEO & Founder",
    image: "placeholder-url",
    description: "10+ năm kinh nghiệm...",
    social: { facebook: "#", linkedin: "#" }
  },
  // ... 2 more leaders
]
```

**Layout**:
- 3 columns
- Image: 400x500, portrait orientation

**Card Hover**:
- Lift up 10px
- Image scale 1.1
- Shadow increase

#### Team Members
**File**: `components/about/TeamMembers.jsx`

**Layout**:
- Grid: auto-fit, min 200px
- 6 members
- Simple cards: Image + Name + Role

#### Case Studies
**File**: `components/about/CaseStudies.jsx`

**Data Structure**:
```javascript
const cases = [
  {
    id: 1,
    image: "placeholder-url",
    category: "E-commerce",
    title: "Tăng 500% doanh số cho thương hiệu thời trang",
    description: "Xây dựng hệ thống...",
    results: [
      { metric: "500%", label: "Tăng trưởng doanh số" },
      { metric: "2M+", label: "Lượt tiếp cận" },
      { metric: "50K+", label: "Khách hàng mới" }
    ]
  },
  // ... 2 more cases
]
```

**Layout**:
- 3 columns (desktop), 1 column (mobile)

**Card Structure**:
- Image: 250px height, category badge overlay
- Content: Padding 35px
- Results grid: 3 columns, bordered top/bottom
- CTA button at bottom

## ANIMATIONS & INTERACTIONS

### Scroll Animations
Use Framer Motion or CSS Intersection Observer:

1. **Fade In from Bottom**:
   - Initial: opacity 0, translateY(30px)
   - Animate: opacity 1, translateY(0)
   - Duration: 0.6s
   - Apply to: Service cards, blog cards, team members

2. **Stagger Children**:
   - Delay: 0.1s between items
   - Apply to: Service cards, stats items

3. **Counter Animation**:
   - Stats numbers count from 0 to target
   - Duration: 2s
   - Easing: ease-out
   - Trigger: When section enters viewport

### Hover Effects

1. **Cards** (service, blog, team):
   - Transform: translateY(-10px)
   - Shadow: Increase
   - Transition: 0.3s ease

2. **Images**:
   - Scale: 1.1
   - Transition: 0.3s ease
   - Overflow: hidden on parent

3. **Buttons**:
   - Primary: Lift up 3px, shadow increase
   - Secondary: Fill with color
   - Links: Increase arrow gap

### Carousel
- Smooth slide transition: 0.5s ease
- Auto-play with pause on hover
- Touch/swipe support on mobile
- Infinite loop

## RESPONSIVE DESIGN

### Breakpoints
```css
mobile: 480px
tablet: 768px
desktop: 1024px
large: 1200px
```

### Mobile Adjustments
1. **Header**:
   - Hamburger menu
   - Full-screen overlay navigation
   - Stack menu items

2. **Hero**:
   - Title: 36px → 28px
   - Stack buttons vertically

3. **Grids**:
   - Services: 4 → 2 → 1 column
   - Stats: 4 → 2 → 2 column
   - Blog: 4 → 2 → 1 column
   - Team: 4 → 2 → 1 column

4. **Testimonials**:
   - Show 1 card only
   - Full-width

5. **Contact**:
   - Stack form below info

6. **Footer**:
   - Stack all columns
   - Stack contact items

## STATE MANAGEMENT

### Required States

1. **Header**:
   - `mobileMenuOpen`: boolean
   - `scrollDirection`: 'up' | 'down' | null
   - `activeSection`: string

2. **Testimonials**:
   - `currentIndex`: number
   - `autoplayEnabled`: boolean

3. **Contact Form**:
   - `formData`: { name, phone, email, message }
   - `isSubmitting`: boolean
   - `submitStatus`: 'idle' | 'success' | 'error'

4. **Animations**:
   - `isInView`: boolean (for each animated section)

## ROUTING

Use React Router:

```javascript
const routes = [
  { path: "/", element: <HomePage /> },
  { path: "/about", element: <AboutPage /> },
  { path: "*", element: <NotFoundPage /> }
]
```

## UTILITIES & HELPERS

### 1. Smooth Scroll
```javascript
// scrollTo.js
export const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId);
  const headerHeight = 80;
  const offsetPosition = element.offsetTop - headerHeight;
  
  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth'
  });
}
```

### 2. Number Counter
```javascript
// useCounter.js
export const useCounter = (end, duration = 2000) => {
  const [count, setCount] = useState(0);
  const [isInView, setIsInView] = useState(false);
  
  useEffect(() => {
    if (!isInView) return;
    
    const increment = end / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);
    
    return () => clearInterval(timer);
  }, [isInView, end, duration]);
  
  return { count, setIsInView };
}
```

### 3. Intersection Observer Hook
```javascript
// useInView.js
export const useInView = (options = {}) => {
  const [isInView, setIsInView] = useState(false);
  const ref = useRef(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsInView(entry.isIntersecting);
    }, { threshold: 0.1, ...options });
    
    if (ref.current) observer.observe(ref.current);
    
    return () => observer.disconnect();
  }, []);
  
  return [ref, isInView];
}
```

## PERFORMANCE OPTIMIZATION

1. **Code Splitting**:
   - Lazy load pages
   - Lazy load heavy components (carousel, animations)

2. **Image Optimization**:
   - Use next-gen formats (WebP)
   - Implement lazy loading
   - Provide placeholder/blur

3. **Animation Performance**:
   - Use transform and opacity only
   - Use CSS will-change for heavy animations
   - Debounce scroll events

4. **Bundle Size**:
   - Tree-shake unused code
   - Use dynamic imports
   - Minimize dependencies

## SEO & META TAGS

### Home Page
```javascript
<Helmet>
  <title>ViSocial - Dịch Vụ Marketing Social Media Chuyên Nghiệp</title>
  <meta name="description" content="Đơn vị hàng đầu..." />
  <meta property="og:title" content="ViSocial..." />
  <meta property="og:image" content="logo-url" />
</Helmet>
```

### About Page
```javascript
<Helmet>
  <title>Giới thiệu - ViSocial</title>
  <meta name="description" content="Tìm hiểu về ViSocial..." />
</Helmet>
```

## ACCESSIBILITY

1. **Keyboard Navigation**:
   - Tab through all interactive elements
   - ESC to close mobile menu
   - Arrow keys for carousel

2. **ARIA Labels**:
   - Add aria-label to icon buttons
   - Add aria-current to active nav items
   - Add aria-expanded to dropdowns

3. **Focus States**:
   - Visible focus indicators
   - Skip to main content link

4. **Color Contrast**:
   - Ensure WCAG AA compliance
   - Test text on gradient backgrounds

## TESTING CHECKLIST

### Functionality
- [ ] All navigation links work
- [ ] Mobile menu opens/closes
- [ ] Dropdowns expand/collapse
- [ ] Form validation works
- [ ] Form submission (mock)
- [ ] Carousel auto-plays
- [ ] Carousel manual controls
- [ ] Smooth scrolling
- [ ] Counter animations trigger

### Responsive
- [ ] Test on mobile (375px, 414px)
- [ ] Test on tablet (768px, 1024px)
- [ ] Test on desktop (1280px, 1920px)
- [ ] Test landscape orientation
- [ ] Images don't overflow
- [ ] Text is readable

### Performance
- [ ] Page load < 3 seconds
- [ ] No layout shifts
- [ ] Smooth 60fps animations
- [ ] Images load progressively

### Browser Compatibility
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari
- [ ] Mobile Chrome

## FILE STRUCTURE

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── PageHeader.jsx
│   ├── home/
│   │   ├── HeroSection.jsx
│   │   ├── ServicesSection.jsx
│   │   ├── StatsSection.jsx
│   │   ├── ClientsSection.jsx
│   │   ├── TestimonialsSection.jsx
│   │   ├── BlogSection.jsx
│   │   ├── EventsSection.jsx
│   │   ├── TeamSection.jsx
│   │   └── ContactSection.jsx
│   ├── about/
│   │   ├── AboutIntro.jsx
│   │   ├── BrandStory.jsx
│   │   ├── MVVSection.jsx
│   │   ├── LeadershipTeam.jsx
│   │   ├── TeamMembers.jsx
│   │   └── CaseStudies.jsx
│   └── ui/
│       ├── Button.jsx
│       ├── Card.jsx
│       ├── Input.jsx
│       └── Carousel.jsx
├── pages/
│   ├── HomePage.jsx
│   ├── AboutPage.jsx
│   └── NotFoundPage.jsx
├── hooks/
│   ├── useCounter.js
│   ├── useInView.js
│   └── useScrollDirection.js
├── utils/
│   ├── scrollTo.js
│   └── constants.js
├── data/
│   ├── services.js
│   ├── stats.js
│   ├── testimonials.js
│   ├── blogPosts.js
│   ├── teamMembers.js
│   └── caseStudies.js
├── styles/
│   ├── global.css
│   ├── variables.css
│   └── animations.css
├── assets/
│   └── images/
│       └── logo.png
├── App.jsx
└── main.jsx
```

## DATA FILES EXAMPLES

### services.js
```javascript
export const services = [
  {
    id: 1,
    icon: "fa-facebook-f",
    iconColor: "primary",
    title: "Dịch vụ Facebook",
    items: [
      "Tạo Fanpage chuẩn SEO",
      "Xây Fanpage triệu view",
      // ...
    ],
    link: "#service-facebook"
  },
  // ...
];
```

### stats.js
```javascript
export const stats = [
  { number: 300, label: "Khách hàng triển khai dịch vụ" },
  // ...
];
```

## IMPLEMENTATION PRIORITY

### Phase 1 - Core Structure
1. Setup React project
2. Create layout components (Header, Footer)
3. Setup routing
4. Create HomePage structure (no content yet)
5. Create AboutPage structure (no content yet)

### Phase 2 - Home Page Content
1. Hero Section
2. Services Section
3. Stats Section (without animation)
4. Contact Section
5. Basic styling

### Phase 3 - About Page Content
1. Page Header
2. About Intro
3. Brand Story
4. MVV Section
5. Leadership & Team

### Phase 4 - Advanced Features
1. Testimonials Carousel
2. Blog Section
3. Events Gallery
4. Case Studies

### Phase 5 - Animations & Polish
1. Scroll animations
2. Counter animations
3. Hover effects
4. Smooth transitions
5. Loading states

### Phase 6 - Optimization
1. Responsive refinement
2. Performance optimization
3. Accessibility improvements
4. SEO implementation
5. Testing & bug fixes

## NOTES FOR AI IMPLEMENTATION

1. **Use Modern React**: Hooks, functional components, no class components
2. **Component Size**: Keep components under 200 lines, split if larger
3. **Prop Types**: Use PropTypes or TypeScript for type safety
4. **CSS Organization**: Use CSS Modules or styled-components for scoped styling
5. **Constants**: Extract repeated values (colors, breakpoints) to constants file
6. **Data Separation**: Keep data in separate files from components
7. **Reusability**: Create reusable UI components (Button, Card, Input)
8. **Error Handling**: Add error boundaries for production
9. **Loading States**: Show loading indicators where appropriate
10. **Comments**: Add JSDoc comments for complex functions

## EXAMPLE COMPONENT STRUCTURE

```jsx
// components/home/ServicesSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../../hooks/useInView';
import { services } from '../../data/services';
import styles from './ServicesSection.module.css';

const ServicesSection = () => {
  const [ref, isInView] = useInView();

  return (
    <section className={styles.services} ref={ref}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Dịch Vụ Của Chúng Tôi</h2>
          <p className={styles.subtitle}>
            Giải pháp marketing đa nền tảng, tối ưu hiệu quả
          </p>
        </div>
        
        <div className={styles.grid}>
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className={`${styles.icon} ${styles[service.iconColor]}`}>
                <i className={`fas ${service.icon}`}></i>
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <ul className={styles.list}>
                {service.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <a href={service.link} className={styles.link}>
                Tìm hiểu thêm <i className="fas fa-arrow-right"></i>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
```

## CONCLUSION

This guide provides comprehensive specifications for building the ViSocial website in React. Follow the structure, styling, and functionality guidelines to create a professional, responsive, and performant website. Focus on component reusability, clean code organization, and smooth user experience.

Remember to:
- Test thoroughly on all devices
- Optimize for performance
- Ensure accessibility
- Add proper error handling
- Document your code
- Follow React best practices

Good luck with the implementation!
