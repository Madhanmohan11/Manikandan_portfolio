import React from 'react';
import { Globe, Smartphone, BookOpen, Sparkles, Image as ImageIcon, Video, Layers } from 'lucide-react';

export interface ProjectLink {
  label: string;
  url: string;
}

export type ProjectCategoryId = 'website' | 'mobile' | 'brochures' | 'logos' | 'social' | 'videos';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategoryId;
  categoryLabel: string;
  description: string;
  tags: string[];
  tools: string[];
  year: number | null;
  /** Local path under /public/projects/<slug>/. Undefined when no real cover could be downloaded. */
  cover?: string;
  /** Extra images for the modal gallery (may be empty). */
  gallery: string[];
  featured?: boolean;
  /** Single primary external link (most projects: their Behance gallery). */
  behanceUrl?: string;
  /** Multiple labeled buttons, used when a project needs more than one link (e.g. Onlearn's UX/UI case studies, or collection cards). */
  links?: ProjectLink[];
  /** True when no real image could be downloaded/confirmed — show a neutral placeholder card. */
  needsImage?: boolean;
  /** 'cover' crops to fill (only safe for UI mockups with no text); defaults to 'contain' so nothing is ever cropped. */
  coverFit?: 'contain' | 'cover';
  /** True when the only known URL for this project is unconfirmed/shared with another project. */
  linkComingSoon?: boolean;
}

export interface ProjectCategory {
  id: 'all' | ProjectCategoryId;
  label: string;
  shortLabel: string;
  icon: React.ReactNode;
}

export const categories: ProjectCategory[] = [
  { id: 'all', label: 'All Projects', shortLabel: 'All', icon: React.createElement(Layers, { className: 'w-4 h-4' }) },
  { id: 'website', label: 'Website Designs', shortLabel: 'Websites', icon: React.createElement(Globe, { className: 'w-4 h-4' }) },
  { id: 'mobile', label: 'Mobile App Designs', shortLabel: 'Mobile Apps', icon: React.createElement(Smartphone, { className: 'w-4 h-4' }) },
  { id: 'brochures', label: 'Brochures & Flyers', shortLabel: 'Brochures', icon: React.createElement(BookOpen, { className: 'w-4 h-4' }) },
  { id: 'logos', label: 'Logos & Identity', shortLabel: 'Logos', icon: React.createElement(Sparkles, { className: 'w-4 h-4' }) },
  { id: 'social', label: 'Social & Posters', shortLabel: 'Social', icon: React.createElement(ImageIcon, { className: 'w-4 h-4' }) },
  { id: 'videos', label: 'Promotion Videos', shortLabel: 'Videos', icon: React.createElement(Video, { className: 'w-4 h-4' }) },
];

const p = (slug: string, file: string) => `/projects/${slug}/${file}`;

export const allProjects: ProjectItem[] = [
  // --- Website Designs ---
  {
    id: 'gadget-cave',
    title: 'Gadget Cave',
    subtitle: 'Electronics & gadget e-commerce website design.',
    category: 'website',
    categoryLabel: 'Website Design',
    description: 'Website design for an electronics and gadget e-commerce brand, focused on clear product browsing.',
    tags: ['Figma', 'adobe illustrator', 'Adobe Photoshop'],
    tools: ['Figma', 'Adobe Illustrator', 'Adobe Photoshop'],
    year: 2024,
    cover: p('gadget-cave', 'cover.jpg'),
    gallery: [p('gadget-cave', 'cover.jpg')],
    featured: true,
    behanceUrl: 'https://www.behance.net/gallery/197771455/Gadget-Cave',
  },
  {
    id: 'neeragi-ecommerce',
    title: 'Neeragi E Commerce Website',
    subtitle: 'Fashion and lifestyle e-commerce website design.',
    category: 'website',
    categoryLabel: 'Website Design',
    description: 'E-commerce website design built in Figma for a fashion and lifestyle retail brand.',
    tags: ['figma ecommerce'],
    tools: ['Figma'],
    year: 2024,
    cover: p('neeragi-ecommerce', 'cover.jpg'),
    gallery: [p('neeragi-ecommerce', 'cover.jpg')],
    featured: true,
    behanceUrl: 'https://www.behance.net/gallery/212420611/E-commerce-Website',
  },
  {
    id: 'solar-b2b-website',
    title: 'Solar B2B Website',
    subtitle: 'Solar energy B2B website UI/UX design.',
    category: 'website',
    categoryLabel: 'Website Design',
    description: 'B2B website UI/UX design for a solar energy company, covering branding and landing page layout.',
    tags: ['solar', 'Figma', 'ui design', 'ux', 'user interface', 'Web Design', 'UI/UX', 'design', 'Graphic Designer', 'Logo Design'],
    tools: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator'],
    year: 2026,
    cover: p('solar-b2b-website', 'cover.jpg'),
    gallery: [p('solar-b2b-website', 'cover.jpg')],
    behanceUrl: 'https://www.behance.net/gallery/258884905/Solar-Website',
  },
  {
    id: 'festa-solar-website',
    title: 'Festa Solar Website',
    subtitle: 'Solar energy website design with brand identity.',
    category: 'website',
    categoryLabel: 'Website Design',
    description: 'Website design and visual identity work for a solar energy brand.',
    tags: ['Figma', 'UI/UX', 'Web Design', 'Website', 'design', 'branding', 'visual identity'],
    tools: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator'],
    year: 2026,
    cover: p('festa-solar-website', 'cover.jpg'),
    gallery: [p('festa-solar-website', 'cover.jpg')],
    behanceUrl: 'https://www.behance.net/gallery/258885245/Solar-Website',
  },
  {
    id: 'festan-solar-website',
    title: 'Festan Solar Website',
    subtitle: 'Solar energy landing page and UX design.',
    category: 'website',
    categoryLabel: 'Website Design',
    description: 'Landing page and UX design for a solar energy company website.',
    tags: ['Figma', 'ui design', 'UI/UX', 'landing page', 'UX design', 'user interface', 'Experience', 'ux', 'design', 'Graphic Designer'],
    tools: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator'],
    year: 2026,
    cover: p('festan-solar-website', 'cover.jpg'),
    gallery: [p('festan-solar-website', 'cover.jpg')],
    behanceUrl: 'https://www.behance.net/gallery/258885549/Solar-Website',
  },

  // --- Mobile App Designs ---
  {
    id: 'onlearn',
    title: 'Onlearn Community',
    subtitle: 'EdTech learning app — UX and UI case studies.',
    category: 'mobile',
    categoryLabel: 'Mobile App Design',
    description: 'An online-learning community app, documented across a UX case study and a separate UI case study.',
    tags: ['Figma', 'UI/UX', 'UX design', 'portfolio', 'Education', 'learning', 'Social media post', 'Online course', 'online learning', 'e-learning', 'school'],
    tools: ['Figma', 'Adobe XD', 'Canva', 'Balsamiq Mockups'],
    year: 2024,
    cover: p('onlearn', 'cover.jpg'),
    gallery: [p('onlearn', 'cover.jpg'), p('onlearn', '01.jpg')],
    featured: true,
    links: [
      { label: 'UX Case Study', url: 'https://www.behance.net/gallery/191003457/OnLearn-Community' },
      { label: 'UI Case Study', url: 'https://www.behance.net/gallery/192713699/Onlearn-Community' },
    ],
  },
  {
    id: 'green-heaven',
    title: 'Green Heaven',
    subtitle: 'Plant buying and selling mobile app design.',
    category: 'mobile',
    categoryLabel: 'Mobile App Design',
    description: 'Mobile app design for an online plant buying and selling platform.',
    tags: ['plants', 'selling', 'Buying', 'online'],
    tools: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator'],
    year: 2024,
    cover: p('green-heaven', 'cover.jpg'),
    gallery: [p('green-heaven', 'cover.jpg')],
    behanceUrl: 'https://www.behance.net/gallery/194706365/Green-Heaven',
  },
  {
    id: 'feston-solar-b2b-app',
    title: 'Feston Solar B2B App',
    subtitle: 'Solar vendor ordering mobile app (B2B).',
    category: 'mobile',
    categoryLabel: 'Mobile App Design',
    description: 'B2B mobile app design for solar vendor ordering, built around a clear order-management flow.',
    tags: ['Figma', 'UI/UX', 'solar', 'Order', 'photoshop', 'ui design', 'user interface', 'design', 'Mobile app'],
    tools: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator'],
    year: 2026,
    cover: p('feston-solar-b2b-app', 'cover.jpg'),
    gallery: [p('feston-solar-b2b-app', 'cover.jpg')],
    featured: true,
    behanceUrl: 'https://www.behance.net/gallery/258884581/Solar-ordering-Vendor-(B2B)-APP',
  },
  {
    id: 'espresso-cafe',
    title: 'Espresso Café',
    subtitle: 'Café ordering mobile app UI/UX design.',
    category: 'mobile',
    categoryLabel: 'Mobile App Design',
    description: 'Mobile app UI/UX design for a café ordering experience.',
    tags: ['expresso', 'cafe', 'Mobile app', 'UI/UX', 'Figma', 'ui design', 'user interface', 'design'],
    tools: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator'],
    year: 2026,
    cover: p('espresso-cafe', 'cover.jpg'),
    gallery: [p('espresso-cafe', 'cover.jpg')],
    behanceUrl: 'https://www.behance.net/gallery/258884267/Espresso-Cafe',
  },
  {
    id: 'classified-app',
    title: 'Classified App',
    subtitle: 'Classifieds marketplace mobile app design.',
    category: 'mobile',
    categoryLabel: 'Mobile App Design',
    description: 'Mobile app design for a classifieds buy-and-sell marketplace.',
    tags: ['classified', 'UI/UX', 'Mobile app', 'ui design', 'Figma', 'user interface', 'design', 'branding'],
    tools: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator'],
    year: 2026,
    cover: p('classified-app', 'cover.jpg'),
    gallery: [p('classified-app', 'cover.jpg')],
    behanceUrl: 'https://www.behance.net/gallery/258883901/Classified-Mobile-App',
  },
  {
    id: 'comfort-zone',
    title: 'Comfort Zone',
    subtitle: 'Coupon selling mobile app design.',
    category: 'mobile',
    categoryLabel: 'Mobile App Design',
    description: 'Mobile app design for a coupon selling platform.',
    tags: ['Figma', 'ui design', 'UI/UX', 'user interface', 'Mobile app'],
    tools: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator'],
    year: 2026,
    cover: p('comfort-zone', 'cover.jpg'),
    gallery: [p('comfort-zone', 'cover.jpg')],
    behanceUrl: 'https://www.behance.net/gallery/258884797/Coupon-Selling',
  },

  // --- Brochures & Flyers ---
  {
    id: 'trading-company',
    title: 'Trading Company',
    subtitle: 'Trading and brokerage brochure design.',
    category: 'brochures',
    categoryLabel: 'Brochures & Flyers',
    description: 'Print brochure design for a trading and brokerage company.',
    tags: ['abobe photoshop', 'adobe illustrator', 'branding', 'brochure'],
    tools: ['Adobe Photoshop', 'Adobe Illustrator'],
    year: 2026,
    cover: p('trading-company', 'cover.jpg'),
    gallery: [p('trading-company', 'cover.jpg'), p('trading-company', '01.jpg'), p('trading-company', '02.jpg'), p('trading-company', '03.jpg'), p('trading-company', '04.jpg'), p('trading-company', '05.jpg')],
    behanceUrl: 'https://www.behance.net/gallery/254208821/Trading-And-Brokerage-Brochure',
  },
  {
    id: 'tourism',
    title: 'Tourism',
    subtitle: 'Travel agency brochure design.',
    category: 'brochures',
    categoryLabel: 'Brochures & Flyers',
    description: 'Print brochure design for a travel and tourism agency.',
    tags: ['Figma', 'Adobe Photoshop', 'adobe illustrator', 'brochure', 'branding'],
    tools: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator'],
    year: 2026,
    cover: p('tourism', 'cover.jpg'),
    gallery: [p('tourism', 'cover.jpg'), p('tourism', '01.jpg'), p('tourism', '02.jpg'), p('tourism', '03.jpg'), p('tourism', '04.jpg'), p('tourism', '05.jpg')],
    behanceUrl: 'https://www.behance.net/gallery/253861283/Travel-Agency-Brochure',
  },
  {
    id: 'plantopia',
    title: 'Plantopia',
    subtitle: 'Plant brand identity brochure design.',
    category: 'brochures',
    categoryLabel: 'Brochures & Flyers',
    description: 'Branding brochure design for a plant-focused brand.',
    tags: ['adobe illustrator', 'Adobe Photoshop', 'Branding Brochure'],
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    year: 2026,
    cover: p('plantopia', 'cover.jpg'),
    gallery: [p('plantopia', 'cover.jpg'), p('plantopia', '01.jpg'), p('plantopia', '02.jpg'), p('plantopia', '03.jpg'), p('plantopia', '04.jpg')],
    behanceUrl: 'https://www.behance.net/gallery/254208943/Planptopia-Branding-Brochure',
  },
  {
    id: 'kiddy-kids',
    title: 'Kiddy Kids',
    subtitle: 'Brochure design (link unconfirmed).',
    category: 'brochures',
    categoryLabel: 'Brochures & Flyers',
    description: 'Brochure design project. The Behance link on record for this project is unconfirmed (it duplicates the Plantopia link), so it is not shown here — see the report for details.',
    tags: [],
    tools: [],
    year: null,
    gallery: [],
    needsImage: true,
    linkComingSoon: true,
    links: [{ label: 'More Brochures & Flyers (Drive)', url: 'https://drive.google.com/drive/folders/1ycQgAGNVte5mTADofaZowAxnd5kri2_4?usp=sharing' }],
  },

  // --- Logos & Identity ---
  {
    id: 'unic-logos-portfolio',
    title: 'Unic Logos Portfolio',
    subtitle: 'Logo and brand identity design collection.',
    category: 'logos',
    categoryLabel: 'Logos & Identity',
    description: 'A collection of logo and brand identity design work.',
    tags: ['#Logos', '#Branding', '#brand', '#company'],
    tools: ['Adobe Illustrator'],
    year: 2026,
    cover: p('unic-logos-portfolio', 'cover.jpg'),
    gallery: [
      p('unic-logos-portfolio', 'cover.jpg'),
      p('unic-logos-portfolio', '01.jpg'),
      p('unic-logos-portfolio', '02.jpg'),
      p('unic-logos-portfolio', '03.jpg'),
      p('unic-logos-portfolio', '04.jpg'),
      p('unic-logos-portfolio', '05.jpg'),
    ],
    behanceUrl: 'https://www.behance.net/gallery/253511891/Unic-Logos-Portfolio',
  },

  // --- Social & Posters (collection card — no single project link) ---
  {
    id: 'social-posters',
    title: 'Social & Posters',
    subtitle: 'Social media creatives and poster design collection.',
    category: 'social',
    categoryLabel: 'Social & Posters',
    description: 'A running collection of social media creatives and poster designs, hosted across Drive, Behance and Instagram rather than as single gallery entries.',
    tags: [],
    tools: [],
    year: null,
    gallery: [],
    needsImage: true,
    links: [
      { label: 'Drive', url: 'https://drive.google.com/drive/folders/161A8YM88kL-5UskeOneJCpSl1ff5gVWz?usp=drive_link' },
      { label: 'Behance', url: 'https://www.behance.net/manikanuiux' },
      { label: 'Instagram', url: 'https://www.instagram.com/san_creatives_official/' },
    ],
  },

  // --- Promotion Videos (collection card — no single project link) ---
  {
    id: 'promotion-videos',
    title: 'Promotion Videos',
    subtitle: 'AI video editing and promotional reels collection.',
    category: 'videos',
    categoryLabel: 'Promotion Videos',
    description: 'A running collection of promotional video edits, hosted across Instagram and Drive rather than as single gallery entries.',
    tags: [],
    tools: [],
    year: null,
    gallery: [],
    needsImage: true,
    links: [
      { label: 'Instagram', url: 'https://www.instagram.com/san_creatives_official/' },
      { label: 'Drive', url: 'https://drive.google.com/drive/folders/1niPMU1WTqas9Vu4m4_-AjdD9fOAkBbVu?usp=drive_link' },
    ],
  },
];
