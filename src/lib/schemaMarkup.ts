/**
 * Schema.org Structured Data Generator
 * Generates JSON-LD structured data for better Google indexing and rich snippets
 */

interface SchemaConfig {
  name?: string;
  description?: string;
  url?: string;
  image?: string;
  author?: string;
  datePublished?: string;
  dateModified?: string;
  price?: number;
  currency?: string;
  ratingValue?: number;
  reviewCount?: number;
}

/**
 * Organization Schema - For homepage and main pages
 */
export const generateOrganizationSchema = (): object => {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    'name': 'Skill Coders',
    'url': 'https://www.skillcoders.com',
    'logo': 'https://www.skillcoders.com/logo.png',
    'description': 'Skill Coders is an innovative skill development and learning platform offering practical courses, quizzes, and career guidance.',
    'foundingDate': '2024-01-01',
    'founders': [
      {
        '@type': 'Person',
        'name': 'Mr. Allu Hemanth Prem Kumar',
        'jobTitle': 'Founder & CEO'
      },
      {
        '@type': 'Person',
        'name': 'Mr. Jakkam Narayana Reddy',
        'jobTitle': 'Co-Founder'
      }
    ],
    'contactPoint': {
      '@type': 'ContactPoint',
      'telephone': '+91-9177331409',
      'contactType': 'Customer Service',
      'email': 'info@skillcoders.com',
      'areaServed': 'IN'
    },
    'sameAs': [
      'https://www.facebook.com/skillcoders',
      'https://www.twitter.com/skillcoders',
      'https://www.instagram.com/skillcoders',
      'https://www.linkedin.com/company/skillcoders'
    ],
    'address': {
      '@type': 'PostalAddress',
      'addressCountry': 'IN',
      'addressLocality': 'India'
    }
  };
};

/**
 * Course Schema - For individual courses
 */
export const generateCourseSchema = (config: SchemaConfig & {
  instructor?: string;
  level?: string;
  duration?: string;
  students?: number;
}): object => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    'name': config.name || '',
    'description': config.description || '',
    'url': config.url || '',
    'image': config.image || '',
    'provider': {
      '@type': 'Organization',
      'name': 'Skill Coders',
      'url': 'https://www.skillcoders.com'
    },
    'instructor': {
      '@type': 'Person',
      'name': config.instructor || 'Expert Instructor'
    },
    'educationLevel': config.level || 'Beginner',
    'duration': config.duration || 'PT4W',
    'studentsEnrolled': config.students || 0,
    'offers': {
      '@type': 'Offer',
      'url': config.url || '',
      'price': config.price || '0',
      'priceCurrency': config.currency || 'INR',
      'availability': 'https://schema.org/InStock'
    },
    'aggregateRating': {
      '@type': 'AggregateRating',
      'ratingValue': config.ratingValue || '4.5',
      'reviewCount': config.reviewCount || '100'
    },
    'inLanguage': 'en-US'
  };
};

/**
 * CourseList Schema - For courses page
 */
export const generateCourseListSchema = (courses: Array<{
  name: string;
  url: string;
  image: string;
}>): object => {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    'itemListElement': courses.map((course, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'url': course.url,
      'name': course.name,
      'image': course.image
    }))
  };
};

/**
 * BreadcrumbList Schema - For navigation hierarchy
 */
export const generateBreadcrumbSchema = (breadcrumbs: Array<{
  name: string;
  url: string;
}>): object => {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': breadcrumbs.map((breadcrumb, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'name': breadcrumb.name,
      'item': breadcrumb.url
    }))
  };
};

/**
 * WebPage Schema - For individual pages
 */
export const generateWebPageSchema = (config: SchemaConfig): object => {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    'name': config.name || '',
    'description': config.description || '',
    'url': config.url || '',
    'image': config.image || '',
    'datePublished': config.datePublished || new Date().toISOString(),
    'dateModified': config.dateModified || new Date().toISOString(),
    'publisher': {
      '@type': 'Organization',
      'name': 'Skill Coders',
      'logo': {
        '@type': 'ImageObject',
        'url': 'https://www.skillcoders.com/logo.png'
      }
    },
    'author': {
      '@type': 'Organization',
      'name': config.author || 'Skill Coders'
    }
  };
};

/**
 * Article/BlogPost Schema
 */
export const generateArticleSchema = (config: SchemaConfig & {
  articleBody?: string;
  wordCount?: number;
}): object => {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    'headline': config.name || '',
    'description': config.description || '',
    'image': config.image || '',
    'datePublished': config.datePublished || new Date().toISOString(),
    'dateModified': config.dateModified || new Date().toISOString(),
    'author': {
      '@type': 'Person',
      'name': config.author || 'Skill Coders'
    },
    'publisher': {
      '@type': 'Organization',
      'name': 'Skill Coders',
      'logo': {
        '@type': 'ImageObject',
        'url': 'https://www.skillcoders.com/logo.png'
      }
    },
    'mainEntityOfPage': {
      '@type': 'WebPage',
      '@id': config.url || ''
    },
    'wordCount': config.wordCount || 1000
  };
};

/**
 * AggregateRating Schema - For reviews/ratings
 */
export const generateRatingSchema = (config: SchemaConfig & {
  bestRating?: number;
  worstRating?: number;
}): object => {
  return {
    '@context': 'https://schema.org',
    '@type': 'AggregateRating',
    'ratingValue': config.ratingValue || '4.5',
    'bestRating': config.bestRating || '5',
    'worstRating': config.worstRating || '1',
    'reviewCount': config.reviewCount || '100',
    'name': config.name || ''
  };
};

/**
 * LocalBusiness Schema - For contact/location pages
 */
export const generateLocalBusinessSchema = (): object => {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    'name': 'Skill Coders',
    'image': 'https://www.skillcoders.com/logo.png',
    'description': 'Practical skill development and online learning platform in India.',
    'url': 'https://www.skillcoders.com',
    'telephone': '+91-9177331409',
    'email': 'info@skillcoders.com',
    'areaServed': 'IN',
    'address': {
      '@type': 'PostalAddress',
      'addressCountry': 'IN',
      'addressLocality': 'India'
    },
    'sameAs': [
      'https://www.facebook.com/skillcoders',
      'https://www.twitter.com/skillcoders',
      'https://www.instagram.com/skillcoders',
      'https://www.linkedin.com/company/skillcoders'
    ]
  };
};

/**
 * FAQ Schema - For FAQ sections
 */
export const generateFAQSchema = (faqs: Array<{
  question: string;
  answer: string;
}>): object => {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map(faq => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer
      }
    }))
  };
};

/**
 * VideoObject Schema - For videos
 */
export const generateVideoSchema = (config: SchemaConfig & {
  videoUrl: string;
  thumbnailUrl: string;
  uploadDate?: string;
  duration?: string;
}): object => {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    'name': config.name || '',
    'description': config.description || '',
    'thumbnailUrl': config.thumbnailUrl || '',
    'uploadDate': config.uploadDate || new Date().toISOString(),
    'duration': config.duration || 'PT10M',
    'contentUrl': config.videoUrl || '',
    'embedUrl': config.videoUrl || ''
  };
};

export default {
  generateOrganizationSchema,
  generateCourseSchema,
  generateCourseListSchema,
  generateBreadcrumbSchema,
  generateWebPageSchema,
  generateArticleSchema,
  generateRatingSchema,
  generateLocalBusinessSchema,
  generateFAQSchema,
  generateVideoSchema
};
