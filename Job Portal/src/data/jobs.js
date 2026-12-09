export const WORK_MODES = [
  { value: 'remote', label: 'Remote' },
  { value: 'hybrid', label: 'Hybrid' },
  { value: 'onsite', label: 'On-site' },
];

export const EXPERIENCE_LEVELS = [
  { value: 'entry', label: 'Entry Level (0–2 yrs)' },
  { value: 'mid', label: 'Mid Level (2–5 yrs)' },
  { value: 'senior', label: 'Senior (5+ yrs)' },
  { value: 'lead', label: 'Staff / Lead' },
];

export const EMPLOYMENT_TYPES = [
  { value: 'full-time', label: 'Full-time' },
  { value: 'contract', label: 'Contract' },
  { value: 'part-time', label: 'Part-time' },
];

export const SALARY_THRESHOLDS = [
  { value: '0', label: 'Any Salary' },
  { value: '80000', label: '$80k+' },
  { value: '120000', label: '$120k+' },
  { value: '160000', label: '$160k+' },
  { value: '190000', label: '$190k+' },
];

export const DEPARTMENTS = [
  'Engineering',
  'Design',
  'Product',
  'Data',
  'Marketing',
];

export const APPLICATION_STAGES = [
  { id: 'applied', label: 'Submitted', description: 'Application received by hiring team' },
  { id: 'screening', label: 'Resume Review', description: 'Recruiter & hiring manager review' },
  { id: 'interview', label: 'Interview', description: 'Technical & team panel rounds' },
  { id: 'offer', label: 'Offer', description: 'Compensation & final terms' },
];

export const JOBS = [
  {
    id: 'fe-react-northstar',
    title: 'Senior Frontend Engineer (React & Design Systems)',
    company: 'Northstar Cloud',
    companyInitials: 'NC',
    brandColor: '#2563EB',
    verified: true,
    department: 'Engineering',
    location: 'San Francisco, CA (Remote US/Canada)',
    workMode: 'remote',
    experienceLevel: 'senior',
    employmentType: 'full-time',
    salaryMin: 165000,
    salaryMax: 205000,
    postedDaysAgo: 1,
    applicantsCount: 38,
    featured: true,
    skills: ['React.js', 'JavaScript', 'CSS Architecture', 'Accessibility', 'Vite', 'React Router'],
    summary:
      'Lead the frontend architecture of Northstar’s developer observability console, crafting fast, accessible React interfaces and our multi-product component system.',
    responsibilities: [
      'Architect and ship interactive data-dense views, faceted search flows, and real-time log viewers in React.',
      'Own and evolve our internal accessible UI component library with WCAG 2.1 AA compliance.',
      'Collaborate directly with product designers and backend API teams to cut p95 render latency.',
      'Mentor mid-level engineers through RFC reviews, pairing, and pragmatic automated testing.',
    ],
    requirements: [
      '5+ years building production web applications with React.js, modern JavaScript, and semantic HTML/CSS.',
      'Deep understanding of client-side routing, URL state synchronization, and state management patterns.',
      'Track record shipping accessible keyboard-navigable interfaces and responsive layouts.',
      'Experience profiling browser performance and optimizing bundle size.',
    ],
    benefits: [
      '100% remote-first culture with $2,500 home office & ergonomics stipend',
      'Comprehensive medical, dental, and vision coverage (100% employee, 80% dependents)',
      '401(k) with 4% automatic company match + meaningful early-stage equity',
      'Flexible PTO with mandatory 2-week annual recharge',
    ],
    companyInfo: {
      size: '180–250 employees',
      stage: 'Series B ($48M raised)',
      founded: '2021',
      about:
        'Northstar Cloud builds lightning-fast distributed tracing and developer telemetry tools trusted by over 1,400 engineering teams.',
    },
    screeningQuestion: 'Describe a complex client-side search or filtering UI you built and how you kept it fast.',
  },
  {
    id: 'pd-systems-atelier',
    title: 'Product Designer, Workflow & Search Experience',
    company: 'Atelier Labs',
    companyInitials: 'AL',
    brandColor: '#7C3AED',
    verified: true,
    department: 'Design',
    location: 'New York, NY',
    workMode: 'hybrid',
    experienceLevel: 'mid',
    employmentType: 'full-time',
    salaryMin: 135000,
    salaryMax: 165000,
    postedDaysAgo: 2,
    applicantsCount: 54,
    featured: true,
    skills: ['Figma', 'Design Systems', 'Interaction Design', 'Prototyping', 'User Research'],
    summary:
      'Shape end-to-end discovery, search, and workspace workflows for creative teams using Atelier’s collaborative asset platform.',
    responsibilities: [
      'Design intuitive faceted search, filtering, and preview experiences across desktop and mobile web.',
      'Partner closely with frontend engineers to ensure pixel-accurate implementation and micro-interactions.',
      'Conduct weekly customer usability sessions and synthesize insights into crisp product specs.',
    ],
    requirements: [
      '3+ years designing B2B or prosumer SaaS web applications.',
      'Strong portfolio showcasing complex information architecture and form workflows.',
      'Fluency in Figma components, variables, and responsive layout grids.',
    ],
    benefits: [
      'Hybrid schedule (Tue–Thu in SoHo studio) with catered lunches',
      'Annual $2,000 learning & design conference budget',
      'Full health benefits & 16 weeks paid parental leave',
    ],
    companyInfo: {
      size: '90–120 employees',
      stage: 'Series A ($22M raised)',
      founded: '2022',
      about:
        'Atelier Labs creates collaborative review and version-control software for modern brand and product design teams.',
    },
    screeningQuestion: 'Share a link to a case study where you simplified a multi-step form or filter flow.',
  },
  {
    id: 'fs-platform-veridian',
    title: 'Staff Full-Stack Engineer, Hiring Marketplace',
    company: 'Veridian Talent',
    companyInitials: 'VT',
    brandColor: '#059669',
    verified: true,
    department: 'Engineering',
    location: 'Remote (Global)',
    workMode: 'remote',
    experienceLevel: 'lead',
    employmentType: 'full-time',
    salaryMin: 195000,
    salaryMax: 235000,
    postedDaysAgo: 3,
    applicantsCount: 29,
    featured: true,
    skills: ['React.js', 'Node.js', 'PostgreSQL', 'Search Indexing', 'System Design', 'REST APIs'],
    summary:
      'Lead technical direction for Veridian’s matching engine and candidate application pipeline serving 400k+ monthly active job seekers.',
    responsibilities: [
      'Design scalable faceted search APIs and low-latency React storefronts with URL-persisted query state.',
      'Drive technical architecture across frontend, API gateway, and search indexing services.',
      'Establish engineering quality standards, observability SLOs, and progressive rollout practices.',
    ],
    requirements: [
      '7+ years of full-stack software engineering experience, with deep expertise in React and Node/Go.',
      'Hands-on experience with Elasticsearch, OpenSearch, or PostgreSQL full-text & faceted indexing.',
      'Proven leadership mentoring multi-team engineering squads.',
    ],
    benefits: [
      'Fully distributed team across 14 countries with async-first workflows',
      '$4,000 annual coworking + wellness + hardware allowance',
      'Top-of-market cash compensation + transparent equity refreshers',
    ],
    companyInfo: {
      size: '300+ employees',
      stage: 'Series C ($95M raised)',
      founded: '2019',
      about:
        'Veridian connects vetted technical talent with climate-tech and high-growth software companies worldwide.',
    },
    screeningQuestion: 'How do you approach keeping URL search parameters and async server results in sync without race conditions?',
  },
  {
    id: 'jr-fe-kestrel',
    title: 'Junior Frontend Developer (React & UI)',
    company: 'Kestrel FinTech',
    companyInitials: 'KF',
    brandColor: '#0284C7',
    verified: true,
    department: 'Engineering',
    location: 'Austin, TX',
    workMode: 'hybrid',
    experienceLevel: 'entry',
    employmentType: 'full-time',
    salaryMin: 82000,
    salaryMax: 102000,
    postedDaysAgo: 1,
    applicantsCount: 112,
    featured: false,
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Responsive Design', 'Git'],
    summary:
      'Join our customer-facing treasury dashboard team to build responsive onboarding forms, transaction tables, and interactive financial calculators.',
    responsibilities: [
      'Build clean, semantic React components from Figma specifications.',
      'Implement client-side form validation, accessible error states, and responsive mobile layouts.',
      'Write unit and component tests and participate in supportive daily code reviews.',
    ],
    requirements: [
      '0–2 years of professional experience or standout portfolio projects in React.js.',
      'Solid grasp of JavaScript ES6+, Flexbox/Grid, and browser developer tools.',
      'Eagerness to learn accessibility standards and clean component architecture.',
    ],
    benefits: [
      'Structured mentorship pairing with a Senior Frontend Engineer',
      'Hybrid 3 days/week in downtown Austin + commuter pass',
      'Medical/dental/vision + $1,200 education stipend',
    ],
    companyInfo: {
      size: '65 employees',
      stage: 'Seed / Series A',
      founded: '2023',
      about:
        'Kestrel FinTech helps mid-sized startups automate cashflow forecasting, corporate cards, and vendor payouts.',
    },
    screeningQuestion: 'Tell us about a responsive React project you built from scratch and what you learned.',
  },
  {
    id: 'pm-growth-lumen',
    title: 'Senior Product Manager, Core Search & Discovery',
    company: 'Lumen Commerce',
    companyInitials: 'LC',
    brandColor: '#D97706',
    verified: true,
    department: 'Product',
    location: 'Seattle, WA',
    workMode: 'hybrid',
    experienceLevel: 'senior',
    employmentType: 'full-time',
    salaryMin: 160000,
    salaryMax: 192000,
    postedDaysAgo: 4,
    applicantsCount: 41,
    featured: false,
    skills: ['Product Strategy', 'A/B Testing', 'SQL', 'Search Relevance', 'Roadmapping'],
    summary:
      'Own the buyer discovery funnel, faceted search relevance, and conversion optimization across Lumen’s B2B wholesale marketplace.',
    responsibilities: [
      'Define KPIs, run experimentation roadmaps, and improve search-to-checkout conversion.',
      'Partner with ML relevance and frontend squads to ship dynamic facet ranking and instant filters.',
      'Translate merchant and buyer feedback into high-leverage quarterly initiatives.',
    ],
    requirements: [
      '4+ years in product management on consumer or B2B marketplace search/discovery surfaces.',
      'Data fluency with SQL, funnel analytics, and hypothesis-driven A/B experimentation.',
    ],
    benefits: [
      'Hybrid 2 days/week in Belltown, Seattle',
      'Competitive salary + annual performance bonus + RSUs',
      'Comprehensive healthcare and 401(k) match',
    ],
    companyInfo: {
      size: '420 employees',
      stage: 'Series C',
      founded: '2018',
      about:
        'Lumen Commerce powers digital wholesale purchasing for 35,000 independent retailers across North America.',
    },
    screeningQuestion: 'What metric would you prioritize when evaluating a faceted job or product search redesign?',
  },
  {
    id: 'data-analytics-solstice',
    title: 'Analytics Engineer (dbt & Product Telemetry)',
    company: 'Solstice Energy',
    companyInitials: 'SE',
    brandColor: '#0D9488',
    verified: true,
    department: 'Data',
    location: 'Remote (US Timezones)',
    workMode: 'remote',
    experienceLevel: 'mid',
    employmentType: 'full-time',
    salaryMin: 130000,
    salaryMax: 158000,
    postedDaysAgo: 5,
    applicantsCount: 33,
    featured: false,
    skills: ['SQL', 'dbt', 'Snowflake', 'Python', 'Data Modeling', 'Looker'],
    summary:
      'Build clean, tested data models powering Solstice’s grid-optimization analytics and executive product metrics.',
    responsibilities: [
      'Own modular dbt transformations across telemetry, billing, and customer engagement datasets.',
      'Collaborate with product and engineering teams to standardize event tracking schemas.',
      'Build self-serve dashboards and automated data quality alerts.',
    ],
    requirements: [
      '2–5 years in analytics engineering or data engineering with modern cloud warehouses.',
      'Expert SQL and software-engineering rigor (Git workflows, CI tests, documentation).',
    ],
    benefits: [
      'Mission-driven climate software company (100% remote US)',
      'Generous PTO + paid volunteer days + home office setup',
      'Medical, dental, vision & equity grant',
    ],
    companyInfo: {
      size: '140 employees',
      stage: 'Series B',
      founded: '2020',
      about:
        'Solstice Energy orchestrates distributed solar and battery storage networks for community microgrids.',
    },
    screeningQuestion: 'Describe how you structure dbt testing to catch upstream schema drift early.',
  },
  {
    id: 'ui-eng-harbor',
    title: 'UI Engineer (Contract — Design System Refresh)',
    company: 'Harbor Health',
    companyInitials: 'HH',
    brandColor: '#E11D48',
    verified: false,
    department: 'Engineering',
    location: 'Remote (US / UK)',
    workMode: 'remote',
    experienceLevel: 'mid',
    employmentType: 'contract',
    salaryMin: 120000,
    salaryMax: 145000,
    postedDaysAgo: 2,
    applicantsCount: 47,
    featured: false,
    skills: ['React.js', 'CSS Modules', 'Storybook', 'ARIA', 'Forms', 'JavaScript'],
    summary:
      '6-month contract (with conversion option) to modernize patient intake forms, modal flows, and responsive navigation across our clinician portal.',
    responsibilities: [
      'Refactor legacy form wizards into accessible, modular React components with crisp validation.',
      'Document interactive states and edge cases in Storybook.',
      'Ensure flawless responsive behavior across tablets and desktop viewports.',
    ],
    requirements: [
      '3+ years specializing in UI engineering, CSS layout systems, and React forms.',
      'Strong sensitivity to typography, spacing, and accessible keyboard focus management.',
    ],
    benefits: [
      'Flexible remote hours with core overlap 10am–2pm EST',
      'Weekly direct invoicing with potential full-time conversion',
    ],
    companyInfo: {
      size: '110 employees',
      stage: 'Series A',
      founded: '2021',
      about:
        'Harbor Health streamlines outpatient scheduling and care coordination for independent clinics.',
    },
    screeningQuestion: 'What is your approach to accessible modal focus trapping and form validation announcements?',
  },
  {
    id: 'be-go-obsidian',
    title: 'Backend Software Engineer, Search & Indexing',
    company: 'Obsidian Data',
    companyInitials: 'OD',
    brandColor: '#334155',
    verified: true,
    department: 'Engineering',
    location: 'Boston, MA',
    workMode: 'onsite',
    experienceLevel: 'mid',
    employmentType: 'full-time',
    salaryMin: 145000,
    salaryMax: 175000,
    postedDaysAgo: 6,
    applicantsCount: 24,
    featured: false,
    skills: ['Go', 'PostgreSQL', 'OpenSearch', 'Distributed Systems', 'Docker'],
    summary:
      'Build high-throughput ingestion pipelines and sub-30ms faceted query APIs for Obsidian’s enterprise knowledge graph.',
    responsibilities: [
      'Optimize OpenSearch index mappings, aggregations, and query caching layers.',
      'Develop resilient Go microservices with comprehensive integration tests.',
      'Collaborate with frontend teams on pagination, cursor stability, and facet counts.',
    ],
    requirements: [
      '3+ years building backend services in Go, Rust, or Java.',
      'Practical experience tuning SQL and search engine queries under heavy load.',
    ],
    benefits: [
      'On-site engineering hub in Kendall Square with daily meals',
      '401(k) match, relocation support, and annual wellness bonus',
    ],
    companyInfo: {
      size: '220 employees',
      stage: 'Series B',
      founded: '2020',
      about:
        'Obsidian Data helps R&D organizations index and query petabytes of engineering and lab documentation.',
    },
    screeningQuestion: 'Have you tuned faceted aggregation performance in PostgreSQL or OpenSearch? Share a brief example.',
  },
  {
    id: 'mkt-web-meridian',
    title: 'Web Experience & Growth Developer',
    company: 'Meridian AI',
    companyInitials: 'MA',
    brandColor: '#4F46E5',
    verified: true,
    department: 'Marketing',
    location: 'San Francisco, CA',
    workMode: 'hybrid',
    experienceLevel: 'mid',
    employmentType: 'full-time',
    salaryMin: 125000,
    salaryMax: 152000,
    postedDaysAgo: 3,
    applicantsCount: 39,
    featured: false,
    skills: ['React.js', 'HTML/CSS', 'SEO', 'Analytics', 'Animations', 'CMS'],
    summary:
      'Own Meridian’s interactive marketing site, live product sandboxes, and high-converting campaign landing pages.',
    responsibilities: [
      'Build interactive product demos, pricing calculators, and resource hubs in React.',
      'Partner with growth marketing on Core Web Vitals, technical SEO, and conversion experiments.',
      'Maintain reusable landing-page modules with strict brand polish.',
    ],
    requirements: [
      '2+ years building responsive marketing and interactive web experiences in React.',
      'Eye for visual craft, motion timing, and cross-browser fidelity.',
    ],
    benefits: [
      'Hybrid SF office near Montgomery BART',
      'Competitive salary + equity + commuter & wellness perks',
    ],
    companyInfo: {
      size: '85 employees',
      stage: 'Series A ($30M raised)',
      founded: '2023',
      about:
        'Meridian AI builds workflow copilots for legal and compliance review teams.',
    },
    screeningQuestion: 'Share a landing page or interactive web demo you built that balanced motion with fast load speed.',
  },
  {
    id: 'ux-research-cobalt',
    title: 'UX Researcher (Part-Time / Flexible)',
    company: 'Cobalt Civic',
    companyInitials: 'CC',
    brandColor: '#2563EB',
    verified: true,
    department: 'Design',
    location: 'Remote (US)',
    workMode: 'remote',
    experienceLevel: 'mid',
    employmentType: 'part-time',
    salaryMin: 75000,
    salaryMax: 95000,
    postedDaysAgo: 7,
    applicantsCount: 28,
    featured: false,
    skills: ['User Interviews', 'Usability Testing', 'Accessibility', 'Survey Design'],
    summary:
      '25 hrs/week remote role leading evaluative research and accessibility testing for public-sector benefits portals.',
    responsibilities: [
      'Plan and moderate remote usability sessions with diverse applicants and caseworkers.',
      'Audit multi-step application forms for plain-language clarity and screen-reader usability.',
      'Deliver concise insight briefs to designers and product leads.',
    ],
    requirements: [
      '2+ years conducting qualitative and quantitative UX research.',
      'Experience testing assistive technologies or public-interest digital services.',
    ],
    benefits: [
      'Flexible 25-hour schedule with pro-rated health & 401(k) benefits',
      'Meaningful civic impact across state and municipal programs',
    ],
    companyInfo: {
      size: '55 employees',
      stage: 'Profitable / Bootstrapped',
      founded: '2018',
      about:
        'Cobalt Civic partners with city and state agencies to modernize public digital services.',
    },
    screeningQuestion: 'What techniques do you use to make usability studies inclusive for first-time digital applicants?',
  },
  {
    id: 'ml-eng-prisma',
    title: 'Senior ML Engineer, Job Matching & Ranking',
    company: 'Prisma Works',
    companyInitials: 'PW',
    brandColor: '#9333EA',
    verified: true,
    department: 'Data',
    location: 'New York, NY (Remote Eligible)',
    workMode: 'remote',
    experienceLevel: 'senior',
    employmentType: 'full-time',
    salaryMin: 185000,
    salaryMax: 225000,
    postedDaysAgo: 2,
    applicantsCount: 31,
    featured: true,
    skills: ['Python', 'PyTorch', 'Embeddings', 'Ranking', 'Search Relevance'],
    summary:
      'Build semantic retrieval and two-tower ranking models that match candidates to roles with transparent skill explanations.',
    responsibilities: [
      'Train and evaluate hybrid lexical + vector search models for job discovery.',
      'Design offline evaluation benchmarks and online shadow/A/B experiments.',
      'Work closely with backend search engineers to serve sub-50ms ranked results.',
    ],
    requirements: [
      '4+ years applying ML to search ranking, recommendations, or NLP retrieval.',
      'Strong Python engineering fundamentals and experimentation discipline.',
    ],
    benefits: [
      'Remote-friendly with optional NYC hub access',
      'Annual $3,000 conference & GPU/compute budget',
      'Full health coverage + meaningful equity package',
    ],
    companyInfo: {
      size: '160 employees',
      stage: 'Series B',
      founded: '2021',
      about:
        'Prisma Works builds skill-graph infrastructure for career mobility and internal talent marketplaces.',
    },
    screeningQuestion: 'How would you combine structured facet filters (salary, remote) with semantic ranking scores?',
  },
  {
    id: 'fe-lead-stratos',
    title: 'Lead Frontend Architect, Enterprise Studio',
    company: 'Stratos Robotics',
    companyInitials: 'SR',
    brandColor: '#EA580C',
    verified: true,
    department: 'Engineering',
    location: 'San Jose, CA',
    workMode: 'onsite',
    experienceLevel: 'lead',
    employmentType: 'full-time',
    salaryMin: 200000,
    salaryMax: 240000,
    postedDaysAgo: 4,
    applicantsCount: 19,
    featured: false,
    skills: ['React.js', 'WebSockets', 'Canvas/SVG', 'Architecture', 'Performance'],
    summary:
      'Lead frontend architecture for Stratos’s warehouse fleet telemetry and live robotics mission-control web app.',
    responsibilities: [
      'Set technical direction for a 10-engineer frontend group building high-frequency React dashboards.',
      'Architect resilient WebSocket streaming state and interactive floorplan visualizations.',
      'Partner with hardware and embedded teams on diagnostic tooling.',
    ],
    requirements: [
      '7+ years in frontend engineering with experience leading multi-person technical teams.',
      'Expertise handling high-frequency UI updates without jank.',
    ],
    benefits: [
      'On-site robotics lab access + catered meals + EV charging',
      'Top-tier base salary, bonus, and pre-IPO equity',
    ],
    companyInfo: {
      size: '350 employees',
      stage: 'Series C',
      founded: '2019',
      about:
        'Stratos Robotics builds autonomous warehouse fulfillment fleets and cloud orchestration software.',
    },
    screeningQuestion: 'How do you prevent React re-render bottlenecks in dashboards receiving 30+ telemetry updates per second?',
  },
  {
    id: 'assoc-pm-cascade',
    title: 'Associate Product Manager, Candidate Experience',
    company: 'Cascade HR',
    companyInitials: 'CH',
    brandColor: '#16A34A',
    verified: true,
    department: 'Product',
    location: 'Chicago, IL',
    workMode: 'hybrid',
    experienceLevel: 'entry',
    employmentType: 'full-time',
    salaryMin: 88000,
    salaryMax: 108000,
    postedDaysAgo: 5,
    applicantsCount: 76,
    featured: false,
    skills: ['Product Specs', 'User Flows', 'Analytics', 'Agile', 'Wireframing'],
    summary:
      'Drive candidate application transparency features, automated status timelines, and mobile-first resume workflows.',
    responsibilities: [
      'Interview job seekers to identify friction points in application and tracking flows.',
      'Write clear PRDs and acceptance criteria with engineering and design partners.',
      'Monitor funnel drop-off and iterate on application completion rates.',
    ],
    requirements: [
      '0–2 years in product management, product operations, or software engineering.',
      'Strong analytical clarity and empathy for job-seeker workflows.',
    ],
    benefits: [
      'Chicago Loop hybrid office (2 days/week)',
      'Structured APM cohort mentorship + full benefits',
    ],
    companyInfo: {
      size: '130 employees',
      stage: 'Series B',
      founded: '2020',
      about:
        'Cascade HR builds transparent applicant tracking and collaborative hiring tools for people-first teams.',
    },
    screeningQuestion: 'What is one feature you would add to an application status tracker to reduce candidate anxiety?',
  },
  {
    id: 'pmm-launch-quartz',
    title: 'Product Marketing Manager, Developer Tools',
    company: 'Quartz Cloud',
    companyInitials: 'QC',
    brandColor: '#0F172A',
    verified: true,
    department: 'Marketing',
    location: 'Remote (North America)',
    workMode: 'remote',
    experienceLevel: 'senior',
    employmentType: 'full-time',
    salaryMin: 145000,
    salaryMax: 175000,
    postedDaysAgo: 8,
    applicantsCount: 22,
    featured: false,
    skills: ['Positioning', 'Launch GTM', 'Technical Writing', 'Developer Marketing'],
    summary:
      'Lead product launches, developer messaging, and competitive positioning for Quartz’s serverless edge database.',
    responsibilities: [
      'Craft crisp technical positioning, launch blogs, and interactive demo narratives.',
      'Partner with DevRel and Sales to build field enablement and customer case studies.',
    ],
    requirements: [
      '4+ years in B2B developer tools product marketing.',
      'Ability to speak credibly with software engineers and technical founders.',
    ],
    benefits: [
      '100% remote North America + annual team retreats',
      'Full health coverage, 401(k) match, and equity',
    ],
    companyInfo: {
      size: '75 employees',
      stage: 'Series A',
      founded: '2022',
      about:
        'Quartz Cloud delivers globally replicated SQL databases with zero-config branching for modern web teams.',
    },
    screeningQuestion: 'What makes a developer-tool launch announcement feel genuinely useful rather than hype-driven?',
  },
];

export const INITIAL_APPLICATIONS = [
  {
    id: 'app-seed-1',
    jobId: 'pd-systems-atelier',
    applicantName: 'Jordan Rivera',
    applicantEmail: 'jordan.rivera@example.com',
    applicantPhone: '(555) 234-8910',
    portfolioUrl: 'https://jordanrivera.design',
    experienceYears: '4 years',
    expectedSalary: '$150,000',
    resumeFileName: 'Jordan_Rivera_Product_Designer_2026.pdf',
    resumeFileSize: '412 KB',
    coverNote:
      'Led the redesign of multi-facet search and filter drawers at my current SaaS team, increasing search completion by 28%.',
    screeningAnswer: 'Shared interactive Figma & production React filter case study.',
    stage: 'interview',
    rejected: false,
    submittedAt: '2026-12-03T14:20:00Z',
    updatedAt: '2026-12-07T16:45:00Z',
    notes: 'Portfolio walkthrough scheduled with Design Lead for Thursday at 2:00 PM EST.',
    timeline: [
      { stage: 'applied', date: '2026-12-03', label: 'Application submitted with resume' },
      { stage: 'screening', date: '2026-12-05', label: 'Recruiter screen completed (30 min)' },
      { stage: 'interview', date: '2026-12-07', label: 'Advanced to Portfolio & Systems Panel' },
    ],
  },
  {
    id: 'app-seed-2',
    jobId: 'fs-platform-veridian',
    applicantName: 'Jordan Rivera',
    applicantEmail: 'jordan.rivera@example.com',
    applicantPhone: '(555) 234-8910',
    portfolioUrl: 'https://github.com/jordanrivera',
    experienceYears: '6 years',
    expectedSalary: '$205,000',
    resumeFileName: 'Jordan_Rivera_Staff_Engineer_Resume.pdf',
    resumeFileSize: '388 KB',
    coverNote:
      'Built URL-synced faceted job discovery experiences and PostgreSQL search indices serving 250k+ weekly users.',
    screeningAnswer: 'Use AbortController + React Router searchParams as single source of truth.',
    stage: 'screening',
    rejected: false,
    submittedAt: '2026-12-06T09:15:00Z',
    updatedAt: '2026-12-08T11:10:00Z',
    notes: 'Recruiter confirmed hiring manager is reviewing technical background this week.',
    timeline: [
      { stage: 'applied', date: '2026-12-06', label: 'Application submitted with resume' },
      { stage: 'screening', date: '2026-12-08', label: 'Moved to Hiring Manager Review' },
    ],
  },
  {
    id: 'app-seed-3',
    jobId: 'ui-eng-harbor',
    applicantName: 'Jordan Rivera',
    applicantEmail: 'jordan.rivera@example.com',
    applicantPhone: '(555) 234-8910',
    portfolioUrl: 'https://jordanrivera.dev',
    experienceYears: '5 years',
    expectedSalary: '$135,000',
    resumeFileName: 'Jordan_Rivera_UI_Engineer_CV.docx',
    resumeFileSize: '295 KB',
    coverNote:
      'Specialize in WCAG 2.1 AA form architecture, focus management in modals, and scalable CSS token systems.',
    screeningAnswer: 'Trap focus inside dialog, restore trigger focus on close, announce errors via aria-live.',
    stage: 'applied',
    rejected: false,
    submittedAt: '2026-12-08T18:30:00Z',
    updatedAt: '2026-12-08T18:30:00Z',
    notes: '',
    timeline: [
      { stage: 'applied', date: '2026-12-08', label: 'Application submitted with resume' },
    ],
  },
];

export function formatSalaryRange(min, max) {
  const fmt = (n) => `$${Math.round(n / 1000)}k`;
  return `${fmt(min)} – ${fmt(max)}`;
}

export function formatPostedAgo(days) {
  if (days === 0) return 'Today';
  if (days === 1) return '1d ago';
  return `${days}d ago`;
}

export function formatLabel(list, value) {
  return list.find((item) => item.value === value)?.label || value;
}

export function matchesJobFilters(job, filters, excludeFacet = null) {
  const { q, loc, remote, exp, type, minSalary, dept } = filters;

  if (q) {
    const query = q.trim().toLowerCase();
    const haystack = [
      job.title,
      job.company,
      job.department,
      job.location,
      job.summary,
      ...job.skills,
    ]
      .join(' ')
      .toLowerCase();
    const terms = query.split(/\s+/).filter(Boolean);
    if (!terms.every((term) => haystack.includes(term))) {
      return false;
    }
  }

  if (loc) {
    const locQuery = loc.trim().toLowerCase();
    if (!job.location.toLowerCase().includes(locQuery)) {
      return false;
    }
  }

  if (excludeFacet !== 'remote' && remote.length > 0) {
    if (!remote.includes(job.workMode)) return false;
  }

  if (excludeFacet !== 'exp' && exp.length > 0) {
    if (!exp.includes(job.experienceLevel)) return false;
  }

  if (excludeFacet !== 'type' && type.length > 0) {
    if (!type.includes(job.employmentType)) return false;
  }

  if (excludeFacet !== 'dept' && dept.length > 0) {
    if (!dept.includes(job.department)) return false;
  }

  if (excludeFacet !== 'minSalary' && minSalary && Number(minSalary) > 0) {
    if (job.salaryMax < Number(minSalary)) return false;
  }

  return true;
}
