/**
 * Single source of truth for Arjun's Portfolio.
 * Update project descriptions, screenshots (`screenshot`), live deployment links (`liveUrl`),
 * or add new GitHub repository entries here without touching UI components.
 */

export const PROFILE = {
  name: 'Arjun',
  brand: 'ARJUN.',
  role: 'Frontend Developer | React Developer | UI/UX Designer',
  tagline:
    'I build thoughtful digital experiences by combining frontend engineering, creative design, and intelligent technology.',
  heroLabel: "HELLO, I'M ARJUN",
  heroDescription:
    "I'm a frontend developer and UI/UX enthusiast exploring the intersection of technology, design, and artificial intelligence. I turn ideas into responsive, user-friendly digital experiences.",
  floatingBadge: 'Frontend Development × UI/UX × AI/ML',
  location: 'Hosur, Tamil Nadu, India',
  email: 's.arjuu1506@gmail.com',
  phone: '+91 9042666854',
  phoneHref: 'tel:+919042666854',
  github: 'https://github.com/sarjuu1506',
  githubRepos: 'https://github.com/sarjuu1506?tab=repositories',
  linkedin: 'https://linkedin.com/in/arjun-s-a2b764380',
  goal: 'Frontend Developer / React Developer / UI/UX Design Internship',
  resumePdfUrl: './Arjun-Resume.pdf',
  resumeFilename: 'Arjun-Resume.pdf',
  portraitUrl: './arjun-profile.jpg',
  closingStatement: 'Creative thinking. Clean code. Meaningful experiences.',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_CONTENT = {
  heading: 'A little about what I do.',
  paragraphs: [
    "I'm pursuing a BE in Artificial Intelligence and Machine Learning at Mahendra Institute of Technology. Alongside my academic learning, I actively develop responsive web applications and explore user-centered design.",
    'I enjoy transforming complex ideas into simple, intuitive interfaces. My interests include React development, frontend architecture, UI/UX design, and machine learning applications.',
  ],
  pillars: [
    {
      num: '01',
      title: 'Frontend Engineering',
      description: 'Building responsive, reusable and component-based interfaces.',
      accent: 'cobalt',
    },
    {
      num: '02',
      title: 'UI/UX Design',
      description:
        'Creating intuitive experiences through wireframing, visual hierarchy and user-centered thinking.',
      accent: 'coral',
    },
    {
      num: '03',
      title: 'AI & Machine Learning',
      description: 'Exploring NLP, sentiment analysis and intelligent applications.',
      accent: 'navy',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    label: 'Frontend',
    accent: 'cobalt',
    items: [
      'React',
      'HTML5',
      'CSS3',
      'JavaScript ES6+',
      'Responsive Design',
      'Flexbox and Grid',
      'React Router',
    ],
  },
  {
    id: 'uiux',
    label: 'UI/UX',
    accent: 'coral',
    items: [
      'Figma',
      'Wireframing',
      'Prototyping',
      'Visual Design',
      'Design Systems',
      'User Journey Mapping',
      'Accessibility',
    ],
  },
  {
    id: 'aiml',
    label: 'Programming and AI/ML',
    accent: 'navy',
    items: [
      'Python',
      'NLP',
      'Sentiment Analysis',
      'Data Preprocessing',
      'Scikit-learn',
      'TensorFlow',
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    accent: 'cobalt',
    items: ['VS Code', 'Git', 'GitHub', 'Vite', 'npm', 'Chrome DevTools'],
  },
];

/**
 * Flexible Project Card System
 * - Set `screenshot` to an image path (e.g. '/screenshots/project-01.png') to display an uploaded screenshot.
 *   When `screenshot` is null, a tailored editorial interface preview renders automatically.
 * - Set `liveUrl` to a deployed URL when available; when null, "Live Demo" opens an interactive UI preview modal.
 */
export const FEATURED_PROJECTS = [
  {
    id: 'voice-cloning-detection',
    number: '01',
    category: 'AI / Speech Forensics',
    title: 'Voice Cloning Detection',
    theme: 'navy',
    technologies: ['Python', 'FastAPI', 'Wav2Vec2 / HuBERT', 'ONNX'],
    description:
      'A web application that classifies speech audio as human or AI-generated using pretrained voice-detection models, waveform visualization, and speech emotion analysis.',
    highlights: [
      'Developed a web application to classify speech audio as human or AI-generated using pretrained voice-detection models.',
      'Added audio file upload and live microphone recording, with waveform visualization and segment-level results.',
      'Integrated ONNX-based speech emotion analysis and prosody features; includes an optional custom fine-tuning workflow.',
    ],
    screenshot: null,
    liveUrl: null,
    githubUrl: 'https://github.com/sarjuu1506?tab=repositories',
    mockupType: 'voice',
  },
  {
    id: 'ai-brand-sentiment-monitor',
    number: '02',
    category: 'AI / NLP Application',
    title: 'AI Brand Sentiment Monitor',
    theme: 'cobalt',
    reversed: true,
    technologies: ['Python', 'NLP', 'AI', 'Sentiment Analysis', 'Transformer Models'],
    description:
      'An AI-powered sentiment analysis application that classifies public brand feedback into positive, negative, and neutral categories.',
    highlights: [
      'Built an end-to-end sentiment analysis pipeline.',
      'Implemented text preprocessing and classification.',
      'Designed a dashboard for visualizing sentiment insights and surfacing improvement suggestions.',
      'Advanced through multiple rounds of a national-level app development competition.',
    ],
    screenshot: null,
    liveUrl: null,
    githubUrl: 'https://github.com/sarjuu1506?tab=repositories',
    mockupType: 'sentiment',
  },
  {
    id: 'municipal-waste-management-system',
    number: '03',
    category: 'UI/UX & Responsive Web',
    title: 'Municipal Waste Management System',
    theme: 'light',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    description:
      'A responsive waste management interface designed to help municipal operators visualize collection schedules and waste pickup routes.',
    highlights: [
      'UI/UX design and wireframing.',
      'Responsive layouts using Flexbox and Grid.',
      'Collection schedule visualization.',
      'Accessibility-focused interface design.',
    ],
    screenshot: null,
    liveUrl: null,
    githubUrl: 'https://github.com/sarjuu1506?tab=repositories',
    mockupType: 'waste',
  },
  {
    id: 'frontend-development-practice',
    number: '04',
    category: 'React Architecture',
    title: 'Frontend Development Practice',
    theme: 'navy',
    reversed: true,
    technologies: ['React', 'JavaScript', 'CSS3', 'React Router'],
    description:
      'A collection of frontend development exercises and applications focused on reusable components, responsive layouts, and interactive user experiences.',
    highlights: [
      'Reusable component architecture.',
      'Form validation and controlled components.',
      'Client-side routing.',
      'Responsive web interfaces.',
    ],
    screenshot: null,
    liveUrl: null,
    githubUrl: 'https://github.com/sarjuu1506?tab=repositories',
    mockupType: 'frontend',
  },
];

/**
 * Additional GitHub repositories for discovery.
 * Kept strictly factual to verified repository links without assuming unverified implementation details.
 */
export const ADDITIONAL_REPOSITORIES = [
  {
    id: 'cloud-notes',
    name: 'cloud-notes-',
    badge: 'GitHub Repository',
    description:
      'Public repository on GitHub. View source code, commit history, and project files directly on GitHub.',
    githubUrl: 'https://github.com/sarjuu1506/cloud-notes-',
    screenshot: null,
  },
  {
    id: 'frontend-repo',
    name: 'frontend',
    badge: 'GitHub Repository',
    description:
      'Public frontend repository on GitHub. Inspect codebase structure and recent updates on GitHub.',
    githubUrl: 'https://github.com/sarjuu1506/frontend',
    screenshot: null,
  },
];

export const ACHIEVEMENT = {
  badge: 'National-Level Competition',
  title: 'AI Brand Sentiment Monitor',
  description:
    'Advanced through multiple rounds of a national-level app development competition with the AI Brand Sentiment Monitor, selected from a competitive pool of student developers.',
  footerLeft: 'Selected Student Developer',
  footerRight: 'Multi-Round Qualifier',
};

export const EDUCATION = {
  degree: 'BE – Artificial Intelligence & Machine Learning',
  institution: 'Mahendra Institute of Technology, Tamil Nadu',
  period: '2024–2028',
  languages: [
    { name: 'English', level: 'Fluent' },
    { name: 'Tamil', level: 'Native' },
    { name: 'Japanese', level: 'JLPT N3 (Pursuing)' },
  ],
};
