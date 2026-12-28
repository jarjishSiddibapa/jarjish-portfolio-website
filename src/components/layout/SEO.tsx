import { Helmet } from 'react-helmet-async'
import { profile } from '@/data/profile'

import { seo } from '@/data/seo'

const { siteUrl } = seo

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.primaryRole,
  url: siteUrl,
  email: profile.email,
  knowsAbout: ['Python', 'FastAPI', 'Flask', 'React', 'Node.js', 'Express', 'Java', 'C#', 'Spring Boot', 'PostgreSQL', 'REST APIs', 'API integration', 'ERP integration', 'Oracle EBS', 'SQL', 'PL/SQL', 'MySQL', 'SQLAlchemy', 'pytest', 'Full-Stack Development', 'Software Development', 'Automation', 'Excel reporting', 'Reconciliation', 'OCR', 'Generative AI'],
  hasOccupation: { '@type': 'Occupation', name: 'Software Developer', occupationLocation: { '@type': 'City', name: 'Thane' }, skills: 'Python, SQL, PL/SQL, Java, FastAPI, React, Node.js, Oracle EBS' },
  image: `${siteUrl}${seo.imagePath}`,
  description: seo.description,
  worksFor: { '@type': 'Organization', name: 'RDC Concrete' },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'A.P. Shah Institute of Technology' },
    { '@type': 'CollegeOrUniversity', name: 'Muchhala Polytechnic' },
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Thane',
    addressRegion: 'Maharashtra',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://github.com/jarjishSiddibapa',
    'https://linkedin.com/in/jarjish-siddibapa',
  ],
}

export function SEO() {
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  )
}
