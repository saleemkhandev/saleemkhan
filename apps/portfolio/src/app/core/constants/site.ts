export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export interface SkillGroup {
  readonly title: string;
  readonly items: readonly string[];
}

export interface ExperienceRole {
  readonly company: string;
  readonly title: string;
  readonly period: string;
  readonly highlights: readonly string[];
}

export interface SocialLink {
  readonly label: string;
  readonly href: string;
}

export const SITE = {
  name: 'Saleem Khan',
  fullName: 'Saleem Ulla Khan',
  givenName: 'Saleem',
  familyName: 'Khan',
  title: 'Senior Software Engineer',
  domain: 'https://saleemkhan.dev',
  email: 'saleemkhan.dev@outlook.com',
  location: 'Bengaluru, India',
  region: 'Karnataka',
  tagline:
    'Building scalable software, exploring architecture, and documenting the journey from Senior Engineer to Staff Engineer and beyond.',
  shortBio:
    'Senior Software Engineer with 10+ years building large-scale enterprise web applications using Angular, TypeScript, JavaScript, and Node.js.',
  biography:
    "I'm Saleem Ulla Khan, known professionally as Saleem Khan, a Senior Software Engineer and full-stack developer in Bengaluru (Bangalore), currently at Mimecast. I have 10+ years of experience building large-scale enterprise web applications using Angular, TypeScript, JavaScript, and Node.js. I lead frontend architecture, deliver end-to-end features, design reusable UI components, and collaborate across teams — with a strong background in performance, accessibility, REST APIs, scalable application design, CI/CD, and modern AI-assisted development including Spec-Driven Development and agentic workflows. This site is my public engineering home for architecture thinking, technical experiments, and the journey toward Staff Engineer and architectural leadership.",
  education:
    'BE in Information Science, University Visvesvaraya College of Engineering (UVCE), 2015.',
  description:
    'Saleem Khan (Saleem Ulla Khan), Senior Software Engineer in Bengaluru (Bangalore). 10+ years of full-stack work with Angular, TypeScript and Node.js.',
  pageTitle: 'Saleem Khan | Senior Software Engineer | Bengaluru',
  /** ISO calendar date for ProfilePage dateModified (content last materially updated). */
  contentUpdatedAt: '2026-12-29',
  keywords: [
    'Saleem Khan',
    'Saleem Ulla Khan',
    'Senior Software Engineer',
    'Full Stack Engineer',
    'Bengaluru',
    'Bangalore',
    'saleemkhan.dev',
    'software engineer portfolio',
  ] as const,
  resume: {
    href: '/resume/saleem-khan-resume.pdf',
    label: 'Download CV',
    fileName: 'Saleem-Khan-Resume.pdf',
  },
  portrait: {
    /** Full-resolution PNG kept for structured data / legacy references. */
    src: '/images/saleem-khan.png',
    alt: 'Portrait of Saleem Khan',
    width: 320,
    height: 320,
    /** Displayed ~168px mobile / ~184px desktop; 160/320 cover 1x/2x. */
    sizes: '(min-width: 960px) 11.5rem, 10.5rem',
    srcSet: {
      avif: '/images/saleem-khan-160.avif 160w, /images/saleem-khan-320.avif 320w',
      webp: '/images/saleem-khan-160.webp 160w, /images/saleem-khan-320.webp 320w',
    },
    /** Modern fallback when `<picture>` sources are unsupported. */
    optimizedSrc: '/images/saleem-khan-320.webp',
  },
  ogImage: {
    src: '/images/og-image.jpg',
    alt: 'Saleem Khan — Senior Software Engineer',
    width: 1200,
    height: 800,
  },
  rotatingRoles: [
    'Full-Stack Engineer',
    'Frontend Architect',
    'Software Architect',
    'Staff Software Engineer',
  ] as const,
  navigation: [
    { label: 'Intro', href: '#intro' },
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    // { label: 'Journey', href: '#journey' },
    { label: 'Contact', href: '#contact' },
    { label: 'Blog', href: '/blog' },
  ] as const satisfies readonly NavItem[],
  experience: [
    {
      company: 'Mimecast',
      title: 'Senior Software Engineer',
      period: 'Jul 2024 — Present',
      highlights: [
        'Contributing to a next-generation email security platform spanning multiple products, built with Angular micro frontends in an Nx monorepo.',
        'Adopted Spec-Driven Development and agentic coding workflows to turn requirements into structured specifications, implementation plans, and production-ready code.',
        'Owned features from UI components and state management through API consumption, error handling, and contract alignment with backend teams.',
        'Delivered end-to-end features across frontend and backend, including user flows, forms, and data tables.',
        'Improved shared UI libraries and build tooling, contributing to platform quality, consistency, and cross-team delivery.',
      ],
    },
    {
      company: 'Epsilon',
      title: 'Senior Software Engineer',
      period: 'Sep 2021 — Jul 2024',
      highlights: [
        'Led the migration of existing enterprise applications to a new internal framework, ensuring a seamless transition, minimal disruption, and improved system performance.',
        'Integrated Changelog tracking with Kafka and Elasticsearch, enhancing client module functionality and enabling real-time data processing.',
        'Participated in architectural discussions and complexity analysis, contributing software design practices for scalable services.',
      ],
    },
    {
      company: 'Ceridian (Dayforce)',
      title: 'Software Developer Sr',
      period: 'Mar 2020 — Sep 2021',
      highlights: [
        'Designed and built a leave application suite using Angular, Node.js, Express.js, and MongoDB.',
        'Managed the end-to-end leave application cycle, from request submission and workflow tracking to final approval.',
        'Contributed to system design discussions that improved architecture, usability, security, and overall user experience.',
      ],
    },
    {
      company: 'Appveen (Datanimbus)',
      title: 'Technical Engineer',
      period: 'Feb 2018 — Mar 2020',
      highlights: [
        'Developed frontend components and business logic using Angular, Node.js, Express.js, and MongoDB.',
        'Implemented Angular routing, client-side state management, and backend data flow.',
        'Conducted code reviews to maintain quality, maintainability, and engineering standards.',
      ],
    },
    {
      company: 'Vxceed Software Solutions',
      title: 'UI Developer',
      period: 'Feb 2016 — Feb 2018',
      highlights: [
        'Collaborated with senior developers to design, structure, and modify HTML, CSS, and JavaScript for web pages.',
        'Implemented interactive UI features with JavaScript, including client-side form validation and dynamic content.',
      ],
    },
  ] satisfies readonly ExperienceRole[],
  skillGroups: [
    {
      title: 'Frontend',
      items: [
        'Angular',
        'TypeScript',
        'JavaScript',
        'HTML5',
        'CSS3',
        'SCSS',
        'Material UI',
        'Responsive Design',
        'Accessibility',
        'Performance',
      ],
    },
    {
      title: 'Backend',
      items: ['Node.js', 'Express.js', 'Python', 'Web Services'],
    },
    {
      title: 'Architecture',
      items: [
        'Microservices',
        'Micro Frontend Architecture',
        'Distributed Systems',
        'Software Design',
      ],
    },
    {
      title: 'Data & Messaging',
      items: ['MongoDB', 'PostgreSQL', 'Kafka', 'Data Modeling'],
    },
    {
      title: 'Cloud & DevOps',
      items: [
        'Docker',
        'CI/CD',
        'Jenkins',
        'GitLab',
        'GCP',
        'Azure',
        'Cloud Security',
        'Linux',
        'Shell Scripting',
      ],
    },
    {
      title: 'Practices',
      items: [
        'Test Driven Development',
        'Spec-Driven Development',
        'AI-Assisted Development',
        'Agentic Coding',
        'Root Cause Analysis',
        'Debugging',
        'Code Review',
        'UI Engineering Best Practices',
      ],
    },
  ] as const satisfies readonly SkillGroup[],
  social: [
    {
      label: 'GitHub',
      href: 'https://github.com/saleemkhandev',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/saleemkhan17',
    },
  ] as const satisfies readonly SocialLink[],
} as const;

export function buildJsonLd(): Record<string, unknown> {
  const imageUrl = `${SITE.domain}${SITE.ogImage.src}`;
  const portraitUrl = `${SITE.domain}${SITE.portrait.src}`;
  const personId = `${SITE.domain}/#person`;
  const profilePageId = `${SITE.domain}/#profilepage`;
  const websiteId = `${SITE.domain}/#website`;
  const knowsAbout = SITE.skillGroups.flatMap((group) => [...group.items]);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${SITE.domain}/`,
        name: SITE.name,
        alternateName: [SITE.fullName, 'saleemkhan.dev'],
        description: SITE.description,
        inLanguage: 'en',
        publisher: { '@id': personId },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: SITE.name,
        alternateName: SITE.fullName,
        givenName: SITE.givenName,
        familyName: SITE.familyName,
        url: `${SITE.domain}/`,
        image: portraitUrl,
        email: SITE.email,
        jobTitle: SITE.title,
        description: SITE.shortBio,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bengaluru',
          addressRegion: SITE.region,
          addressCountry: 'IN',
        },
        homeLocation: {
          '@type': 'Place',
          name: SITE.location,
        },
        sameAs: SITE.social.map((link) => link.href),
        worksFor: {
          '@type': 'Organization',
          name: 'Mimecast',
          url: 'https://www.mimecast.com',
        },
        alumniOf: [
          {
            '@type': 'CollegeOrUniversity',
            name: 'University Visvesvaraya College of Engineering',
            alternateName: 'UVCE',
          },
          {
            '@type': 'Organization',
            name: 'Epsilon',
          },
          {
            '@type': 'Organization',
            name: 'Dayforce',
            alternateName: 'Ceridian',
          },
          {
            '@type': 'Organization',
            name: 'Appveen',
            alternateName: 'Datanimbus',
          },
          {
            '@type': 'Organization',
            name: 'Vxceed',
          },
        ],
        knowsAbout,
        mainEntityOfPage: { '@id': profilePageId },
      },
      {
        '@type': 'ProfilePage',
        '@id': profilePageId,
        url: `${SITE.domain}/`,
        name: SITE.pageTitle,
        description: SITE.description,
        dateModified: SITE.contentUpdatedAt,
        isPartOf: { '@id': websiteId },
        about: { '@id': personId },
        mainEntity: { '@id': personId },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: imageUrl,
          width: SITE.ogImage.width,
          height: SITE.ogImage.height,
        },
      },
    ],
  };
}
