import figmaIcon from '../assets/Figma.png';
import photoshopIcon from '../assets/Adobe Photoshop.png';
import illustratorIcon from '../assets/Adobe Illustrator.png';
import xdIcon from '../assets/Adobe XD.png';
import premiereIcon from '../assets/Adobe Premiere Pro.png';
import canvaIcon from '../assets/Canva.png';
import capcutIcon from '../assets/CapCut.png';

import chatGptIcon from '../assets/Chat GPT.png';
import claudeIcon from '../assets/Calude.png';
import geminiIcon from '../assets/Gemini.png';
import grokIcon from '../assets/Grok AI.png';
import canvaAiIcon from '../assets/Canva AI.png';
import magnificIcon from '../assets/Magnific AI.png';
import { allProjects } from './projects';

export const profileConfig = {
  name: 'Manikandaprabhu N.',
  shortName: 'Manikandaprabhu',
  roleTitle: 'Graphic Designer',
  tagline: 'Graphic Designer · UI/UX Designer · AI Video Editor',
  footerTagline: 'Design · Brand · Creative · AI',
  email: 'manikandan.uiux@gmail.com',
  phoneDisplay: '+91 93455 10110',
  phoneHref: 'tel:+919345510110',
  whatsappDisplay: '+91 93455 10110',
  whatsappHref: 'https://wa.me/919345510110',
};

export interface VerifiedSocialLink {
  id: 'linkedin' | 'instagram' | 'behance' | 'whatsapp' | 'email' | 'phone';
  name: string;
  href: string;
  external?: boolean;
}

/** Only verified, real social & contact links. No placeholders. */
export const socialLinksConfig: VerifiedSocialLink[] = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/manikandan-n-917925400',
    external: true,
  },
  {
    id: 'instagram',
    name: 'Instagram',
    href: 'https://www.instagram.com/san_creatives_official/',
    external: true,
  },
  {
    id: 'behance',
    name: 'Behance',
    href: 'https://www.behance.net/manikanuiux',
    external: true,
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    href: 'https://wa.me/919345510110',
    external: true,
  },
  {
    id: 'email',
    name: 'Email',
    href: 'mailto:manikandan.uiux@gmail.com',
  },
];

export interface StatItemConfig {
  id: string;
  target?: number;
  suffix?: string;
  textValue?: string;
  label: string;
  icon: 'experience' | 'projects' | 'clients' | 'industries';
}

/**
 * Central statistics configuration.
 * "Completed Projects" is derived directly from the real project data file, never hardcoded.
 * "Industries Served" has no numeric count on record, so it uses a truthful descriptor.
 */
export const statisticsConfig: StatItemConfig[] = [
  {
    id: 'experience',
    target: 3,
    suffix: '+',
    label: 'Years Experience',
    icon: 'experience',
  },
  {
    id: 'projects',
    target: allProjects.length,
    suffix: '+',
    label: 'Completed Projects',
    icon: 'projects',
  },
  {
    id: 'clients',
    target: 150,
    suffix: '+',
    label: 'Happy Clients',
    icon: 'clients',
  },
  {
    id: 'industries',
    textValue: 'Multi-Sector',
    label: 'Industries Served',
    icon: 'industries',
  },
];

export const aboutConfig = {
  eyebrow: 'About Me',
  heading: 'A Creative Designer Blending Design, Storytelling & AI.',
  bioParagraph:
    "I'm Manikandaprabhu, a passionate graphic designer who enjoys turning new ideas into meaningful visuals, brand stories, and digital experiences that connect with people. I believe good design goes beyond aesthetics—combining traditional craft with modern AI tools to communicate clearly and deliver impactful creative solutions.",
  philosophyHeading: 'My Design Philosophy',
  philosophyParagraphs: [
    'I believe that great design should be simple, meaningful, and user-focused. Every design has a purpose, and my approach is to understand that purpose before bringing an idea to life.',
    'I focus on balancing creativity with functionality, ensuring that every visual element contributes to a clear, memorable, and engaging experience.',
  ],
  capabilities: [
    'Brand & Visual Identity',
    'AI-Powered Visual Content',
    'Marketing & Social Media Design',
    'UI/UX & Creative Direction',
  ],
};

export interface ToolItem {
  id: string;
  name: string;
  shortName: string;
  role: string;
  category: 'design' | 'ai';
  icon?: string;
  badgeType?: 'after-effects' | 'ai-tools';
}

export const designToolsConfig: ToolItem[] = [
  {
    id: 'illustrator',
    name: 'Adobe Illustrator',
    shortName: 'Illustrator',
    role: 'Vector Art & Branding',
    category: 'design',
    icon: illustratorIcon,
  },
  {
    id: 'photoshop',
    name: 'Adobe Photoshop',
    shortName: 'Photoshop',
    role: 'Retouching & Compositing',
    category: 'design',
    icon: photoshopIcon,
  },
  {
    id: 'xd',
    name: 'Adobe XD',
    shortName: 'Adobe XD',
    role: 'User Flows & Wireframes',
    category: 'design',
    icon: xdIcon,
  },
  {
    id: 'premiere',
    name: 'Adobe Premiere Pro',
    shortName: 'Premiere Pro',
    role: 'Video Editing & Cuts',
    category: 'design',
    icon: premiereIcon,
  },
  {
    id: 'after-effects',
    name: 'Adobe After Effects',
    shortName: 'After Effects',
    role: 'Motion & Visual Effects',
    category: 'design',
    badgeType: 'after-effects',
  },
  {
    id: 'figma',
    name: 'Figma',
    shortName: 'Figma',
    role: 'UI/UX & Prototyping',
    category: 'design',
    icon: figmaIcon,
  },
  {
    id: 'canva',
    name: 'Canva',
    shortName: 'Canva',
    role: 'Social & Brand Creatives',
    category: 'design',
    icon: canvaIcon,
  },
  {
    id: 'capcut',
    name: 'CapCut',
    shortName: 'CapCut',
    role: 'Reels & Promo Videos',
    category: 'design',
    icon: capcutIcon,
  },
  {
    id: 'ai-tools',
    name: 'AI Tools',
    shortName: 'AI Tools',
    role: 'Generative Workflows',
    category: 'design',
    badgeType: 'ai-tools',
  },
];

export const aiToolsConfig: ToolItem[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    shortName: 'ChatGPT',
    role: 'Prompt Strategy & Ideation',
    category: 'ai',
    icon: chatGptIcon,
  },
  {
    id: 'claude',
    name: 'Claude',
    shortName: 'Claude',
    role: 'Concept Refinement & Copy',
    category: 'ai',
    icon: claudeIcon,
  },
  {
    id: 'gemini',
    name: 'Gemini',
    shortName: 'Gemini',
    role: 'Multimodal Research',
    category: 'ai',
    icon: geminiIcon,
  },
  {
    id: 'grok',
    name: 'Grok AI',
    shortName: 'Grok AI',
    role: 'Trends & Creative Angles',
    category: 'ai',
    icon: grokIcon,
  },
  {
    id: 'canva-ai',
    name: 'Canva AI',
    shortName: 'Canva AI',
    role: 'Generative Extensions',
    category: 'ai',
    icon: canvaAiIcon,
  },
  {
    id: 'magnific',
    name: 'Magnific AI',
    shortName: 'Magnific AI',
    role: 'High-Res Upscaling',
    category: 'ai',
    icon: magnificIcon,
  },
];

export const softSkillsConfig = [
  'Creative Thinking',
  'Problem-Solving',
  'Teamwork & Collaboration',
  'Adaptability',
  'AI Video Editing',
  'Communication',
  'Attention to Detail',
  'Time Management',
];

export interface ExperienceItemConfig {
  id: string;
  company: string;
  role: string;
  period: string;
  durationNote?: string;
  summary: string;
  highlights: string[];
}

export const experienceConfig: ExperienceItemConfig[] = [
  {
    id: 'leadsense',
    company: 'LeadSense Media India Pvt. Ltd.',
    role: 'AI Graphic Designer',
    period: 'Sep 2026 – Present',
    summary:
      'Creating AI-powered visuals, campaign creatives, and brand designs for multiple clients.',
    highlights: [
      'Creating AI-powered visual creatives for digital marketing campaigns.',
      'Generating innovative concepts using AI image and video tools.',
      'Designing promotional creatives, social media posts, and branding materials.',
      'Integrating AI tools into creative workflows to improve design efficiency.',
      'Combining traditional graphic design skills with AI-generated visuals.',
    ],
  },
  {
    id: 'dlk',
    company: 'DLK Technologies Pvt. Ltd.',
    role: 'UI/UX & Graphic Designer',
    period: 'May 2024 – Aug 2026',
    durationNote: '2 Years 4 Months',
    summary:
      'Designed marketing creatives, social media content, and brand assets across digital and print platforms.',
    highlights: [
      'Designed creative graphics for digital and print platforms.',
      'Created social media posts, marketing creatives, and promotional designs.',
      'Worked on branding, layout design, and visual communication.',
      'Translated business requirements into attractive visual concepts.',
    ],
  },
];
