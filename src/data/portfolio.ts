export interface NavLink {
  label: string;
  href: string;
  id: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  category: 'AI & ML' | 'Web & UI/UX' | 'Networking' | 'Cloud Concepts';
  status: 'Academic AI Project' | 'Development Practice' | 'Academic Concept' | 'Academic Prototype';
  statusNote: string;
  description: string;
  longDescription: string;
  highlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  /**
   * Editable project link — leave empty until you publish a live demo or repo.
   * Example: 'https://github.com/192521159simats-lgtm/your-repo'
   */
  repoUrl: string;
  /**
   * Editable live preview link — leave empty for academic concepts not hosted live.
   */
  liveUrl: string;
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  icon: 'code' | 'megaphone' | 'brain' | 'wrench';
  accent: 'purple' | 'blue' | 'violet' | 'cyan';
  items: string[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  projectType: string;
  icon: 'globe' | 'trending' | 'refresh' | 'sparkles';
  summary: string;
  features: string[];
}

export const SITE_INFO = {
  name: 'Gowtham Raj',
  initials: 'GR',
  title: 'Digital Marketer | Website Developer | AI Enthusiast',
  heroLabel: "HELLO, I'M A DIGITAL CREATOR",
  heroHeading: 'Turning Creative Ideas Into Powerful Digital Experiences.',
  heroDescription:
    'From designing professional websites to exploring AI-powered solutions, I focus on creating digital experiences that make a difference.',
  introduction:
    "I'm a passionate digital creator who loves building beautiful websites, exploring innovative technologies, and helping businesses establish a strong online presence. I combine creativity, technology, and digital marketing to transform ideas into impactful digital solutions.",
  email: 'gowthamraj77d@gmail.com',
  phoneDisplay: '9597073846',
  phoneHref: 'tel:+919597073846',
  locationUrl: 'https://maps.app.goo.gl/8JjahJbfYA1WyBqR6',
  locationLabel: 'View Location on Google Maps',
  socials: {
    github: 'https://github.com/192521159simats-lgtm',
    linkedin: 'https://www.linkedin.com/in/gowtham-raj-2981313b7/',
    instagram: 'https://www.instagram.com/gowtham_raj__7/',
  },
  images: {
    hero: `${import.meta.env.BASE_URL}images/gowtham-hero.png`,
    about: `${import.meta.env.BASE_URL}images/gowtham-about.png`,
    contact: `${import.meta.env.BASE_URL}images/gowtham-contact.png`,
  },
};

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Creative Problem Solver',
    description: 'Approaching challenges with structured thinking and clean visual execution.',
    icon: 'lightbulb' as const,
  },
  {
    title: 'Website Design Enthusiast',
    description: 'Obsessed with modern layouts, balanced spacing, and intuitive user flows.',
    icon: 'layout' as const,
  },
  {
    title: 'Digital Marketing Learner',
    description: 'Exploring how content, social strategy, and branding grow digital presence.',
    icon: 'trending' as const,
  },
  {
    title: 'AI & Technology Explorer',
    description: 'Hands-on curiosity for machine learning models and AI-assisted creation.',
    icon: 'cpu' as const,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Website Development',
    subtitle: 'Designing responsive, modern web experiences ready for deployment.',
    icon: 'code',
    accent: 'purple',
    items: [
      'WordPress',
      'Website Creation',
      'Responsive Web Design',
      'Website Deployment',
      'Vercel',
    ],
  },
  {
    title: 'Digital Marketing',
    subtitle: 'Building visible brands and engaging digital footprints online.',
    icon: 'megaphone',
    accent: 'blue',
    items: [
      'Digital Marketing',
      'Social Media Marketing',
      'Content Creation',
      'Brand Promotion',
      'Online Presence Management',
    ],
  },
  {
    title: 'AI & Technology',
    subtitle: 'Experimenting with applied machine learning and modern AI workflows.',
    icon: 'brain',
    accent: 'violet',
    items: [
      'Python',
      'Machine Learning',
      'MobileNetV2',
      'Google Colab',
      'AI-assisted Development',
    ],
  },
  {
    title: 'Tools',
    subtitle: 'Daily platforms for design, collaboration, prototyping, and building.',
    icon: 'wrench',
    accent: 'cyan',
    items: ['GitHub', 'Figma', 'Canva', 'Antigravity', 'WordPress'],
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'AI & ML',
  'Web & UI/UX',
  'Networking',
  'Cloud Concepts',
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'deepfake-detection',
    number: '01',
    name: 'AI-Based Deepfake Detection Using MobileNetV2',
    category: 'AI & ML',
    status: 'Academic AI Project',
    statusNote:
      'Academic deep learning project built in Google Colab using transfer learning concepts. Project links can be edited in src/data/portfolio.ts.',
    description:
      'An academic AI project focused on identifying real and AI-generated facial images using MobileNetV2 transfer learning. The project combines a trained deep learning model with a user-friendly web application.',
    longDescription:
      'This academic project explores lightweight convolutional neural networks to distinguish authentic facial photographs from synthetically generated media. Using MobileNetV2 transfer learning trained inside Google Colab, the model is paired with an intuitive web interface designed so everyday users can upload images and inspect predictions clearly.',
    highlights: [
      'MobileNetV2 transfer learning architecture for image classification',
      'Training and experimentation workflow structured in Google Colab',
      'Clean web application interface built for straightforward image testing',
      'Focus on practical accessibility alongside core ML fundamentals',
    ],
    technologies: ['Python', 'TensorFlow', 'MobileNetV2', 'Google Colab'],
    image: `${import.meta.env.BASE_URL}images/project-deepfake.jpg`,
    imageAlt: 'Abstract neural network visualization for AI-based deepfake detection',
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: 'website-development',
    number: '02',
    name: 'Professional Website Development',
    category: 'Web & UI/UX',
    status: 'Development Practice',
    statusNote:
      'Ongoing hands-on website design and development work combining WordPress and AI-assisted workflows. Add specific live site URLs in src/data/portfolio.ts as projects publish.',
    description:
      'Creating modern and responsive websites using WordPress and AI-assisted development tools. Focused on attractive layouts, user-friendly navigation, and business branding.',
    longDescription:
      'An ongoing body of web development work centered on helping ideas and businesses look credible online. Each build prioritizes responsive layouts across desktop, tablet, and mobile screens, clean information architecture, consistent visual branding, and fast deployment workflows.',
    highlights: [
      'Responsive business and portfolio layout architecture',
      'Brand-aligned typography, color hierarchy, and visual polish',
      'Intuitive navigation paths designed for clear user journeys',
      'Streamlined WordPress and AI-assisted development workflows',
    ],
    technologies: ['WordPress', 'Website Design', 'AI Tools'],
    image: `${import.meta.env.BASE_URL}images/project-webdev.jpg`,
    imageAlt: 'Dark studio showcase of responsive website layout wireframes',
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: 'disasternet',
    number: '03',
    name: 'DisasterNet – Emergency Communication Network',
    category: 'Networking',
    status: 'Academic Concept',
    statusNote:
      'Academic system concept exploring resilient emergency communication. Not a deployed commercial product.',
    description:
      'An academic project concept designed to explore ad hoc communication networks for emergency communication in disaster-affected areas.',
    longDescription:
      'DisasterNet is an academic networking concept addressing the failure of conventional cellular and power infrastructure during natural disasters. It studies how Mobile Ad Hoc Networks (MANETs) can form decentralized peer-to-peer communication relays to keep vital messages moving between responders and affected communities.',
    highlights: [
      'Decentralized MANET topology concept for infrastructure-free communication',
      'Multi-hop relay design considerations for disaster-affected environments',
      'Focus on reliability when standard cellular networks are unavailable',
      'Structured mobile computing architecture documentation',
    ],
    technologies: ['Mobile Computing', 'MANET', 'Network Architecture'],
    image: `${import.meta.env.BASE_URL}images/project-disasternet.jpg`,
    imageAlt: 'Dark topographic mesh visualization of an emergency ad hoc network',
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: 'mobile-ip-workflow',
    number: '04',
    name: 'Mobile IP Communication Workflow',
    category: 'Web & UI/UX',
    status: 'Academic Prototype',
    statusNote:
      'Interactive UI/UX educational prototype created in Figma to illustrate Mobile IP networking concepts.',
    description:
      'An interactive Figma prototype demonstrating Mobile IP communication, registration processes, Home Agents, Foreign Agents, and packet tunneling.',
    longDescription:
      'Designed to make a complex mobile computing protocol easy to visualize, this interactive Figma prototype walks step by step through how a mobile node maintains a permanent IP address while roaming across networks—covering registration requests, Home Agents, Foreign Agents, care-of addresses, and packet tunneling.',
    highlights: [
      'Step-by-step interactive flow illustrating roaming registration',
      'Visual breakdown of Home Agent and Foreign Agent responsibilities',
      'Clear depiction of packet encapsulation and tunneling paths',
      'Designed for intuitive classroom and technical presentation',
    ],
    technologies: ['Figma', 'UI/UX Design', 'Mobile Computing'],
    image: `${import.meta.env.BASE_URL}images/project-mobileip.jpg`,
    imageAlt: 'Sleek dark routing diagram representing Mobile IP packet tunneling',
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: 'cloud-saas-concepts',
    number: '05',
    name: 'Cloud-Based SaaS Application Concepts',
    category: 'Cloud Concepts',
    status: 'Academic Concept',
    statusNote:
      'Academic cloud architecture concepts exploring multi-domain SaaS application workflows. Not live production platforms.',
    description:
      'Academic application concepts covering library reservation, payroll management, and property management using cloud computing services.',
    longDescription:
      'A suite of academic SaaS design concepts examining how everyday operational workflows translate into scalable cloud-based web applications. The concepts span library seat and book reservations, structured payroll management, and streamlined property tracking built around cloud service fundamentals.',
    highlights: [
      'Library reservation workflow concept for seamless resource booking',
      'Payroll management module concept organized for clarity and access control',
      'Property management dashboard concept covering listing and record tracking',
      'Cloud service architecture considerations for web-first accessibility',
    ],
    technologies: ['Cloud Computing', 'SaaS', 'Web Application Design'],
    image: `${import.meta.env.BASE_URL}images/project-saas.jpg`,
    imageAlt: 'Isometric dark glass cloud architecture representing SaaS concepts',
    repoUrl: '',
    liveUrl: '',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-development',
    number: '01',
    title: 'Website Development',
    projectType: 'Website Development',
    icon: 'globe',
    summary:
      'Modern, responsive websites crafted to showcase your brand clearly and convert visitors across every screen size.',
    features: [
      'Business websites',
      'Portfolio websites',
      'WordPress websites',
      'Responsive website design',
    ],
  },
  {
    id: 'digital-marketing',
    number: '02',
    title: 'Digital Marketing',
    projectType: 'Digital Marketing',
    icon: 'trending',
    summary:
      'Thoughtful online visibility strategies that help your brand connect with the right audience and stay memorable.',
    features: [
      'Social media promotion',
      'Digital brand presence',
      'Content planning',
      'Online marketing strategies',
    ],
  },
  {
    id: 'website-redesign',
    number: '03',
    title: 'Website Redesign',
    projectType: 'Website Redesign',
    icon: 'refresh',
    summary:
      'Refresh outdated websites into clean, mobile-friendly digital experiences with stronger visual hierarchy.',
    features: [
      'Modern website layouts',
      'User experience improvements',
      'Visual branding',
      'Mobile-friendly design',
    ],
  },
  {
    id: 'creative-solutions',
    number: '04',
    title: 'Creative Digital Solutions',
    projectType: 'Creative Digital Solutions',
    icon: 'sparkles',
    summary:
      'Blending AI-assisted tools, modern design thinking, and creative experimentation to turn fresh ideas into reality.',
    features: [
      'AI-assisted solutions',
      'Creative design ideas',
      'Digital project development',
    ],
  },
];

export const WHY_WORK_WITH_ME = [
  {
    number: '01',
    title: 'Creative and modern design approach',
    description:
      'Every project is shaped with contemporary aesthetics, clean typography, and purposeful visual hierarchy that elevates your brand.',
  },
  {
    number: '02',
    title: 'Focus on user-friendly experiences',
    description:
      'Design is never just decoration—navigation, readability, and responsiveness come together so visitors feel comfortable from the first click.',
  },
  {
    number: '03',
    title: 'Passion for learning new technologies',
    description:
      'Staying curious about AI tools, web workflows, and digital marketing trends keeps every solution fresh and forward-looking.',
  },
  {
    number: '04',
    title: 'Commitment to project quality',
    description:
      'Careful attention to layout details, visual consistency, cross-device responsiveness, and clean presentation across every deliverable.',
  },
  {
    number: '05',
    title: 'Focus on understanding client requirements',
    description:
      'Starting with your goals, audience, and vision so the final digital experience genuinely aligns with what you want to achieve.',
  },
];

export const PROJECT_TYPE_OPTIONS = [
  'Website Development',
  'Digital Marketing',
  'Website Redesign',
  'Creative Digital Solutions',
  'Other / Collaboration',
];
