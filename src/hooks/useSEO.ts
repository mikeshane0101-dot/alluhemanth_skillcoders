/**
 * SEO Meta Tags Hook
 * Manages dynamic meta tags, title, and Open Graph tags for each page
 * Improves search engine optimization and social media sharing
 */

import { useEffect } from 'react';

interface SEOMetaTags {
  title?: string;
  description?: string;
  keywords?: string;
  canonical?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: string;
  ogUrl?: string;
  ogImage?: string;
  twitterCard?: 'summary' | 'summary_large_image' | 'app' | 'player';
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  author?: string;
  viewport?: string;
  robots?: string;
  imageAlt?: string;
  structuredData?: object;
}

const defaultMeta: SEOMetaTags = {
  title: 'Skill Coders – Practical Learning Platform | Courses, Quizzes, Interview Preparation & Placement Support',
  description: 'Skill Coders is a skill-based learning platform offering practical courses, online quizzes, interview preparation, and placement support. Learn future-ready skills at an affordable price.',
  keywords: 'Skill Coders, skill development courses, practical learning platform, online quizzes for students, interview preparation courses, affordable skill training, placement support courses, online learning platform India, career skill training',
  canonical: 'https://www.skillcoders.com',
  ogType: 'website',
  ogUrl: 'https://www.skillcoders.com',
  ogImage: 'https://www.skillcoders.com/og-image.png',
  twitterCard: 'summary_large_image',
  author: 'Skill Coders',
  robots: 'index, follow',
  viewport: 'width=device-width, initial-scale=1.0',
};

/**
 * Hook to set SEO meta tags for each page
 * @param metaTags - Custom meta tags for the page
 */
export const useSEO = (metaTags: SEOMetaTags = {}) => {
  const finalMeta = { ...defaultMeta, ...metaTags };

  useEffect(() => {
    // Set title
    if (finalMeta.title) {
      document.title = finalMeta.title;
      updateMetaTag('og:title', finalMeta.ogTitle || finalMeta.title);
      updateMetaTag('twitter:title', finalMeta.twitterTitle || finalMeta.title);
    }

    // Set description
    if (finalMeta.description) {
      updateMetaTag('description', finalMeta.description);
      updateMetaTag('og:description', finalMeta.ogDescription || finalMeta.description);
      updateMetaTag('twitter:description', finalMeta.twitterDescription || finalMeta.description);
    }

    // Set keywords
    if (finalMeta.keywords) {
      updateMetaTag('keywords', finalMeta.keywords);
    }

    // Set robots meta
    if (finalMeta.robots) {
      updateMetaTag('robots', finalMeta.robots);
    }

    // Set Open Graph tags
    if (finalMeta.ogUrl) {
      updateMetaTag('og:url', finalMeta.ogUrl);
    }
    if (finalMeta.ogType) {
      updateMetaTag('og:type', finalMeta.ogType);
    }
    if (finalMeta.ogImage) {
      updateMetaTag('og:image', finalMeta.ogImage);
    }

    // Set Twitter Card tags
    if (finalMeta.twitterCard) {
      updateMetaTag('twitter:card', finalMeta.twitterCard);
    }
    if (finalMeta.twitterImage) {
      updateMetaTag('twitter:image', finalMeta.twitterImage);
    }

    // Set canonical URL
    if (finalMeta.canonical) {
      updateCanonicalLink(finalMeta.canonical);
    }

    // Set author
    if (finalMeta.author) {
      updateMetaTag('author', finalMeta.author);
    }

    // Set structured data (Schema.org)
    if (finalMeta.structuredData) {
      updateStructuredData(finalMeta.structuredData);
    }

    // Scroll to top on route change
    window.scrollTo(0, 0);
  }, [finalMeta]);
};

/**
 * Update or create a meta tag
 */
const updateMetaTag = (name: string, content: string): void => {
  let element = document.querySelector(
    `meta[property="${name}"], meta[name="${name}"]`
  ) as HTMLMetaElement;

  if (!element) {
    element = document.createElement('meta');
    const isProperty = name.startsWith('og:') || name.startsWith('twitter:');
    if (isProperty) {
      element.setAttribute('property', name);
    } else {
      element.setAttribute('name', name);
    }
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
};

/**
 * Update or create canonical link
 */
const updateCanonicalLink = (url: string): void => {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;

  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }

  link.href = url;
};

/**
 * Update or create structured data (JSON-LD)
 */
const updateStructuredData = (data: object): void => {
  let script = document.querySelector(
    'script[type="application/ld+json"]'
  ) as HTMLScriptElement;

  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  script.textContent = JSON.stringify(data);
};

/**
 * Predefined SEO configurations for each page
 */
export const pageSEOConfigs = {
  home: (): SEOMetaTags => ({
    title: 'Skill Coders – Practical Learning Platform | Courses, Quizzes, Interview Preparation & Placement Support',
    description: 'Learn practical skills with Skill Coders. Affordable courses, interactive quizzes, interview prep, and placement support. Start your career transformation today!',
    keywords: 'Skill Coders, online courses, practical learning, interview preparation, placement support, skill development, affordable training',
    canonical: 'https://www.skillcoders.com',
    ogTitle: 'Skill Coders – Where Code Meets Future and Technology',
    ogDescription: 'Join Skill Coders to learn practical skills, participate in quizzes, prepare for interviews, and build a successful career.',
    ogUrl: 'https://www.skillcoders.com',
  }),

  courses: (): SEOMetaTags => ({
    title: 'Programming & Tech Courses | Skill Coders | Learn Practical Skills Online',
    description: 'Explore practical programming courses at Skill Coders. From beginner to advanced levels, learn coding, web development, and tech skills from industry experts.',
    keywords: 'programming courses, coding tutorials, web development, tech skills, online learning, Skill Coders courses',
    canonical: 'https://www.skillcoders.com/courses',
    robots: 'index, follow',
  }),

  quizzes: (): SEOMetaTags => ({
    title: 'Online Quizzes & Assessment Tests | Skill Coders',
    description: 'Test your knowledge with interactive quizzes on programming, web development, and tech skills. Get instant feedback and improve your learning at Skill Coders.',
    keywords: 'online quizzes, coding tests, programming assessment, tech quizzes, Skill Coders',
    canonical: 'https://www.skillcoders.com/quizzes',
  }),

  labs: (): SEOMetaTags => ({
    title: 'Coding Labs & Hands-On Practice | Skill Coders',
    description: 'Practice coding with real-world labs and hands-on projects. Build projects, solve challenges, and gain practical experience on Skill Coders.',
    keywords: 'coding labs, programming exercises, hands-on practice, coding challenges, Skill Coders',
    canonical: 'https://www.skillcoders.com/labs',
  }),

  career: (): SEOMetaTags => ({
    title: 'Career Guidance & Interview Preparation | Skill Coders',
    description: 'Get expert career guidance and interview preparation support. Learn job-ready skills and land your dream position with Skill Coders.',
    keywords: 'career guidance, interview preparation, job training, resume building, Skill Coders career',
    canonical: 'https://www.skillcoders.com/career',
  }),

  about: (): SEOMetaTags => ({
    title: 'About Skill Coders | Learn Our Mission & Vision',
    description: 'Discover Skill Coders mission to make quality tech education accessible to everyone. Meet our team of expert instructors and founders.',
    keywords: 'about Skill Coders, mission, vision, team, educational platform',
    canonical: 'https://www.skillcoders.com/about',
    robots: 'index, follow',
  }),

  pricing: (): SEOMetaTags => ({
    title: 'Pricing Plans | Affordable Courses at Skill Coders',
    description: 'View our transparent and affordable pricing plans. Choose the best plan for your learning needs at Skill Coders.',
    keywords: 'pricing, course fees, affordable learning, subscription plans, Skill Coders pricing',
    canonical: 'https://www.skillcoders.com/pricing',
  }),

  register: (): SEOMetaTags => ({
    title: 'Sign Up | Start Your Learning Journey with Skill Coders',
    description: 'Register now and start learning practical skills. Join thousands of students already learning on Skill Coders.',
    keywords: 'sign up, registration, enroll, Skill Coders',
    canonical: 'https://www.skillcoders.com/register',
    robots: 'index, follow',
  }),

  login: (): SEOMetaTags => ({
    title: 'Login | Skill Coders',
    description: 'Login to your Skill Coders account and continue learning.',
    canonical: 'https://www.skillcoders.com/login',
    robots: 'noindex, follow',
  }),

  courseDetail: (courseTitle: string, courseDescription: string): SEOMetaTags => ({
    title: `${courseTitle} | Learn with Skill Coders`,
    description: courseDescription || 'Learn practical skills with this comprehensive course on Skill Coders.',
    keywords: `${courseTitle}, course, learning, Skill Coders`,
    canonical: `https://www.skillcoders.com/course/${courseTitle.toLowerCase().replace(/\s+/g, '-')}`,
  }),
};

export default useSEO;
