export type ProjectCategory = 'all' | 'commercial' | 'product' | 'events' | 'personal';

const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\/+/, '')}`;

export type PlateTheme =
  | 'hero'
  | 'binv-1'
  | 'binv-2'
  | 'binv-3'
  | 'vizmu'
  | 'fengany-1'
  | 'fengany-2'
  | 'fengany-3'
  | 'box-1'
  | 'box-2'
  | 'fashion-1'
  | 'fashion-2'
  | 'cinematic';

export interface ProjectFrame {
  id: string;
  label: string;
  aspect: '9:16' | '4:5' | '16:9' | 'wide-banner';
  timecode: string;
  caption: string;
  theme: PlateTheme;
  /** Optional path to a real image asset dropped into public/assets/ */
  imageSrc?: string;
  /** Optional direct MP4 video URL (e.g. /assets/videos/reel.mp4) for inline playback */
  videoUrl?: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  location: string;
  year: string;
  formatLabel: string;
  summary: string;
  brief: string;
  approach: string;
  outcome: string;
  deliverables: string[];
  layout: 'wide-triptych' | 'single-tall' | 'triptych' | 'diptych' | 'cinema';
  frames: ProjectFrame[];
  whatsappTopic: string;
}

export interface CreatorPost {
  id: string;
  platform: 'TikTok' | 'Instagram';
  dateLabel: string;
  metricValue: number;
  metricDisplay: string;
  metricUnit: string;
  secondaryMetric?: string;
  title: string;
  description: string;
  url: string;
  isPinned?: boolean;
  /** Relative bar percentage for views comparison (Instagram uses comment metric so separated) */
  barPercent: number;
}

export interface CapabilityItem {
  number: string;
  domain: string;
  title: string;
  description: string;
  tools: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  details: string;
  deliverable: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  bullets: string[];
}

export const PROFILE = {
  name: 'Kamal Mohamed',
  firstName: 'KAMAL',
  lastName: 'MOHAMED',
  handle: '@kamalpov_',
  roleLine: 'Content Creator · Video Editor · Mobile Videographer',
  location: 'Cairo, Egypt',
  availability: 'Available Remote & On-Site · Egypt, KSA & Gulf',
  phoneDisplay: '+20 104 126 8620',
  phoneRaw: '201041268620',
  email: 'kamalmuhameed@outlook.com',
  whatsappUrl: 'https://wa.me/201041268620',
  linkedinUrl: 'https://www.linkedin.com/in/kamal-mohamed-879451421',
  tiktokUrl: 'https://www.tiktok.com/@kamalpov_',
  instagramUrl: 'https://www.instagram.com/kamalpov_/',
  canvaUrl: 'https://www.canva.com/d/zR8Y0onGu-tp1v2',
  beaconsUrl: 'https://beacons.ai/kamalmohamed_',
  legacyPortfolioUrl: 'https://kemoo1040-coder.github.io',
  cvFileUrl: asset('assets/aistudio/Kamal_Mohamed_CV_2dfbb6e1.html'),
  heroPortraitUrl: asset('assets/kamal_profile_mono_soft.png'),
  aboutReelCoverUrl: asset('assets/aistudio/about_reel_1038cec7.jpg'),
  heroHeadline: 'Ideas into videos people keep watching.',
  heroCopy:
    'I’m Kamal Mohamed — I create content, shoot visuals, and edit stories for brands and digital platforms. From creator-led educational reels to commercial campaigns, I take the idea from first hook to final cut.',
  aboutSummary:
    'I’m Kamal Mohamed, a Cairo-based video editor, mobile videographer, and content creator. After graduating from Ain Shams University, I focused on sharpening my craft in video editing, cinematography, and color grading — then began delivering commercial work across Egypt and Saudi Arabia in 2025. Alongside client projects, I publish practical breakdowns and editing workflows through @kamalpov_.',
};

export const HERO_METRICS = [
  { value: '200+', target: 200, suffix: '+', label: 'Videos edited', detail: 'Short-form & YouTube' },
  { value: '12+', target: 12, suffix: '+', label: 'Clients served', detail: 'Egypt & Saudi Arabia' },
  { value: '190K+', target: 190, suffix: 'K+', label: 'TikTok views', detail: 'Across 15 published videos' },
  { value: '3,200+', target: 3200, suffix: '+', label: 'Social followers', detail: '2,537 TikTok · 668 IG' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'b-investment',
    index: '01',
    title: 'Real Estate Promo Campaign',
    client: 'B Investment',
    category: 'commercial',
    categoryLabel: 'Real Estate',
    location: '6th of October, Egypt',
    year: '2025–2026',
    formatLabel: '3 Vertical Reels · 9:16',
    summary:
      'End-to-end production for a real estate brokerage: conversion-focused scripting, on-site filming, AI-assisted visuals, pacing, and color grading built to turn views into buyer inquiries.',
    brief:
      'Position B Investment properties as clear, high-trust opportunities for social audiences scrolling fast on Instagram and TikTok.',
    approach:
      'Structured each reel around an immediate spoken hook, filmed crisp presenter and location coverage on-site, blended AI-assisted visual sequences where extra scale was needed, and finished with clean dynamic captions and balanced color.',
    outcome:
      'Delivered a cohesive three-reel campaign tailored to drive direct property inquiries across paid and organic social feeds.',
    deliverables: ['Concept & Script', 'On-Site Shoot', 'AI Visuals', 'Editing', 'Color Grading'],
    layout: 'wide-triptych',
    whatsappTopic: 'Real Estate Campaign',
    frames: [
      {
        id: 'binv-f1',
        label: 'Reel 01 · Property Walkthrough',
        aspect: '9:16',
        timecode: '00:00:34:12',
        caption: 'Exterior reveal, wide-to-tight architectural rhythm, and crisp typography.',
        theme: 'binv-1',
        imageSrc: asset('assets/aistudio/binv_1_4aa9f4be.jpg'),
      },
      {
        id: 'binv-f2',
        label: 'Reel 02 · Presenter Lead Hook',
        aspect: '9:16',
        timecode: '00:00:46:08',
        caption: 'Direct-to-camera value hook with retention cuts and dialogue cleanup.',
        theme: 'binv-2',
        imageSrc: asset('assets/aistudio/binv_2_4c8c9585.jpg'),
      },
      {
        id: 'binv-f3',
        label: 'Reel 03 · AI-Assisted Visuals',
        aspect: '9:16',
        timecode: '00:00:28:19',
        caption: 'AI-supported visual storytelling elevating the final property concept.',
        theme: 'binv-3',
        imageSrc: asset('assets/aistudio/binv_3_9ab2e6f2.jpg'),
      },
    ],
  },
  {
    id: 'vizmu-studio',
    index: '02',
    title: 'Spatial Rhythm',
    client: 'VIZMU Studio',
    category: 'commercial',
    categoryLabel: 'Architecture',
    location: 'Riyadh, KSA',
    year: '2025–2026',
    formatLabel: 'Showcase Reel · 9:16',
    summary:
      'Luxury architectural interior showcase combining CGI integration, cinematic lighting polish, and rhythm-based editing tailored for high-end architectural presentation.',
    brief:
      'Present refined architectural spaces from Riyadh in a calm yet commanding pace that mirrors the studio’s design standards.',
    approach:
      'Cut visual transitions strictly to spatial geometry and sound design beats, letting lighting falloff and material textures lead the frame without cluttered overlays.',
    outcome:
      'A sleek portfolio-grade architectural piece built for studio presentation and luxury social positioning in Saudi Arabia.',
    deliverables: ['Architecture', 'CGI Integration', 'Rhythm Editing', 'Sound Design'],
    layout: 'single-tall',
    whatsappTopic: 'Architectural Showcase Edit',
    frames: [
      {
        id: 'vizmu-f1',
        label: 'Interior Showcase Cut',
        aspect: '9:16',
        timecode: '00:00:41:04',
        caption: 'Balanced highlights, architectural framing, and measured pacing.',
        theme: 'vizmu',
        imageSrc: asset('assets/aistudio/vizmu_6545e72a.jpg'),
      },
    ],
  },
  {
    id: 'fengany-egypt',
    index: '03',
    title: 'Coffee & Machines',
    client: 'Fengany Egypt',
    category: 'product',
    categoryLabel: 'Product · Coffee',
    location: 'Egypt',
    year: '2025–2026',
    formatLabel: '3 Product Reels · 9:16',
    summary:
      'Short-form product and beverage videos highlighting specialty coffee machines, iced drinks, and packaging for Instagram Reels and TikTok.',
    brief:
      'Make hardware features and daily beverage preparation feel tactile, inviting, and native to short-form social feeds.',
    approach:
      'Captured close-up texture shots of pours, crema, and machine details using mobile cinematography, paired with crisp sound effects and brisk social pacing.',
    outcome:
      'Three repeatable social formats showcasing machines, drinks, and brand packaging under one recognizable visual identity.',
    deliverables: ['Product Video', 'Mobile Videography', 'Sound Effects', 'Social Reels'],
    layout: 'triptych',
    whatsappTopic: 'Product & Hospitality Reels',
    frames: [
      {
        id: 'fengany-f1',
        label: 'Reel 01 · Coffee Machine Detail',
        aspect: '9:16',
        timecode: '00:00:26:15',
        caption: 'Precision extraction shot highlighting espresso hardware and sheen.',
        theme: 'fengany-1',
        imageSrc: asset('assets/aistudio/fengany_1_b4fcb984.jpg'),
      },
      {
        id: 'fengany-f2',
        label: 'Reel 02 · Iced Beverage Pour',
        aspect: '9:16',
        timecode: '00:00:22:09',
        caption: 'Fast kinetic beverage sequence with crisp ice and pour foley.',
        theme: 'fengany-2',
        imageSrc: asset('assets/aistudio/fengany_2_c250acc4.jpg'),
      },
      {
        id: 'fengany-f3',
        label: 'Reel 03 · Brand Packaging',
        aspect: '9:16',
        timecode: '00:00:19:21',
        caption: 'Clean tabletop framing introducing product line and packaging.',
        theme: 'fengany-3',
        imageSrc: asset('assets/aistudio/fengany_3_3d68ed66.jpg'),
      },
    ],
  },
  {
    id: 'box-production',
    index: '04',
    title: 'EIEC Exhibition Coverage',
    client: 'Box Production',
    category: 'events',
    categoryLabel: 'Event Coverage · Agency',
    location: 'Cairo, Egypt',
    year: '2025–2026',
    formatLabel: '2 Event Videos · 4:5',
    summary:
      'Event coverage for PC Prime Group / Boman at EIEC, capturing the exhibition booth, interviews, and venue atmosphere in fast-paced social edits.',
    brief:
      'Turn busy exhibition floor footage into polished agency deliverables that capture brand presence, conversations, and energy.',
    approach:
      'Organized multi-angle booth highlights and visitor interactions into tight narrative recaps designed for quick social turnaround.',
    outcome:
      'Delivered two event-coverage edits ready for client recap posts and post-show visibility.',
    deliverables: ['Event Coverage', 'Agency Editing', 'Venue Highlights', 'Social Recap'],
    layout: 'diptych',
    whatsappTopic: 'Event Coverage Video',
    frames: [
      {
        id: 'box-f1',
        label: 'Cut 01 · Booth & Atmosphere',
        aspect: '4:5',
        timecode: '00:00:52:03',
        caption: 'Opening floor energy, booth signage, and dynamic crowd transitions.',
        theme: 'box-1',
        imageSrc: asset('assets/aistudio/box_1_f62dc3f6.jpg'),
      },
      {
        id: 'box-f2',
        label: 'Cut 02 · PC Prime Group / Boman',
        aspect: '4:5',
        timecode: '00:00:48:17',
        caption: 'Focused interviews and showcase moments across the exhibition stand.',
        theme: 'box-2',
        imageSrc: asset('assets/aistudio/box_2_9f05159f.jpg'),
      },
    ],
  },
  {
    id: 'fashion-apparel',
    index: '05',
    title: 'Fashion & Modest Apparel',
    client: 'Retail & Apparel Brands',
    category: 'product',
    categoryLabel: 'Fashion · Retail',
    location: 'Egypt',
    year: '2025–2026',
    formatLabel: 'Vertical Reels · 9:16',
    summary:
      'In-store and lifestyle reels combining garment presentation, visual storytelling, branded motion overlays, and audience-focused calls to action.',
    brief:
      'Elevate everyday fashion retail footage into editorial-feeling vertical reels that clarify styling and encourage direct shopping.',
    approach:
      'Balanced natural in-store movement with subtle motion overlays, clear product messaging, and clean transitions tailored to apparel textures.',
    outcome:
      'Consistent vertical campaign assets built for organic discovery and direct engagement on Instagram and TikTok.',
    deliverables: ['Fashion Reels', 'Mobile Video', 'Motion Overlays', 'CTA Pacing'],
    layout: 'diptych',
    whatsappTopic: 'Fashion & Retail Reels',
    frames: [
      {
        id: 'fashion-f1',
        label: 'Reel 01 · In-Store Edit',
        aspect: '9:16',
        timecode: '00:00:29:11',
        caption: 'Clean hanger-to-wear movement with restrained typographic callouts.',
        theme: 'fashion-1',
        imageSrc: asset('assets/aistudio/fashion_1_6fc52d10.jpg'),
      },
      {
        id: 'fashion-f2',
        label: 'Reel 02 · Lifestyle Story',
        aspect: '9:16',
        timecode: '00:00:31:06',
        caption: 'Soft-graded daylight cut centered on silhouette and fabric drape.',
        theme: 'fashion-2',
        imageSrc: asset('assets/aistudio/fashion_2_a2a35c00.jpg'),
      },
    ],
  },
  {
    id: 'what-comes-next',
    index: '06',
    title: '“ماذا بعد” — Visual Exploration',
    client: 'Personal Film',
    category: 'personal',
    categoryLabel: 'Personal Film · 16:9',
    location: 'Cairo, Egypt',
    year: '2026',
    formatLabel: 'Widescreen Film · 16:9',
    summary:
      'A personal widescreen study exploring moody directional lighting, deliberate camera movement, Arabic title composition, and cinematic color grading.',
    brief:
      'Step outside client briefs to test atmosphere, restraint, and Arabic typographic balance inside a wider theatrical frame.',
    approach:
      'Built an intentional shadow-to-highlight palette in DaVinci Resolve, paced cuts slowly around negative space, and composed native Arabic display titles.',
    outcome:
      'A signature visual piece reflecting personal direction, grading control, and narrative mood.',
    deliverables: ['Cinematography', 'Arabic Title Design', 'Color Grading', 'Personal Project'],
    layout: 'cinema',
    whatsappTopic: 'Cinematic Brand Film',
    frames: [
      {
        id: 'cinematic-f1',
        label: 'Master Frame · Widescreen Cinema Grade',
        aspect: 'wide-banner',
        timecode: '00:01:14:22',
        caption: 'Directional shadow study, anamorphic horizon framing, and Arabic title lockup.',
        theme: 'cinematic',
        imageSrc: asset('assets/aistudio/cinematic_2de2ab1c.jpg'),
      },
    ],
  },
];

export const ADDITIONAL_CREDITS = [
  {
    client: 'YouTube Long-Form Creators',
    scope: 'Consistent, pacing-focused long-form editing for two creators (40K+ subscribers each).',
  },
  {
    client: 'Eugenie Café',
    scope: 'Short-form hospitality reels highlighting drinks, space, and atmosphere.',
  },
];

export const CREATOR_POSTS: CreatorPost[] = [
  {
    id: 'tiktok-intro',
    platform: 'TikTok',
    dateLabel: 'Pinned',
    metricValue: 144100,
    metricDisplay: '144.1K',
    metricUnit: 'views',
    secondaryMetric: '1,664 saves',
    title: 'Creator Intro — “This is the beginning”',
    description: 'Personal introduction and the story behind launching the @kamalpov_ creator brand.',
    url: 'https://www.tiktok.com/@kamalpov_/video/7668761391553121543',
    isPinned: true,
    barPercent: 100,
  },
  {
    id: 'tiktok-qa',
    platform: 'TikTok',
    dateLabel: 'Aug 2026',
    metricValue: 10100,
    metricDisplay: '10.1K',
    metricUnit: 'views',
    title: 'Creator Q&A & Filmmaking Experience',
    description: 'Sharing lessons from real client projects, answering questions, and connecting with the audience.',
    url: 'https://www.tiktok.com/@kamalpov_/video/7671375660513873170',
    barPercent: 28,
  },
  {
    id: 'tiktok-iphone',
    platform: 'TikTok',
    dateLabel: 'Aug 2026',
    metricValue: 9270,
    metricDisplay: '9,270',
    metricUnit: 'views',
    title: 'iPhone Cinematic Shoot',
    description: 'A practical mobile-filmmaking collaboration demonstrating framing and movement on a phone.',
    url: 'https://www.tiktok.com/@kamalpov_/video/7670239717572594952',
    barPercent: 24,
  },
  {
    id: 'tiktok-invisibility',
    platform: 'TikTok',
    dateLabel: 'Aug 2026',
    metricValue: 5956,
    metricDisplay: '5,956',
    metricUnit: 'views',
    title: 'Invisibility Effect in DaVinci Resolve',
    description: 'A step-by-step VFX tutorial breaking down a clean, creative compositing technique.',
    url: 'https://www.tiktok.com/@kamalpov_/video/7675427711115988232',
    barPercent: 17,
  },
  {
    id: 'tiktok-strobe',
    platform: 'TikTok',
    dateLabel: 'Aug 2026',
    metricValue: 3613,
    metricDisplay: '3,613',
    metricUnit: 'views',
    title: 'Color Isolation Strobe — Magic Mask',
    description: 'Focused DaVinci Resolve masking and color-isolation workflow tutorial.',
    url: 'https://www.tiktok.com/@kamalpov_/video/7679143561476050194',
    barPercent: 12,
  },
  {
    id: 'ig-workflow',
    platform: 'Instagram',
    dateLabel: 'Oct 2026',
    metricValue: 374,
    metricDisplay: '374',
    metricUnit: 'comments',
    title: '3 DaVinci Resolve Workflow Essentials',
    description: 'Practical editing shortcut and workflow tips driving high community discussion.',
    url: 'https://www.instagram.com/kamalpov_/reel/DfFenKnNaxE/',
    barPercent: 64,
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: '01',
    domain: 'Content',
    title: 'Content Creation',
    description: 'Ideas, scroll-stopping hooks, conversion scriptwriting, short-form formats, and educational storytelling.',
    tools: 'Scripting · Format Strategy · Platform Native',
  },
  {
    number: '02',
    domain: 'Camera',
    title: 'Mobile Videography',
    description: 'iPhone cinematic shooting, deliberate framing, camera movement, practical lighting, and on-location capture.',
    tools: 'iPhone Cinema · On-Site · Event Floor',
  },
  {
    number: '03',
    domain: 'Edit',
    title: 'Video Editing',
    description: 'Story structure, rhythm-based pacing, retention cuts, dynamic captions, and long-form YouTube editing.',
    tools: 'Reels · TikTok · YouTube Long-Form',
  },
  {
    number: '04',
    domain: 'Finish',
    title: 'Color & Sound',
    description: 'Balanced color grading, dialogue cleanup, sound design layers, and polished audio finishing.',
    tools: 'DaVinci Color · Soundly · Audio Mix',
  },
  {
    number: '05',
    domain: 'Visuals',
    title: 'Motion Graphics & VFX',
    description: 'Titles, Arabic typography, Magic Mask isolations, motion overlays, and purposeful compositing.',
    tools: 'Magic Mask · Compositing · Titles',
  },
  {
    number: '06',
    domain: 'Workflow',
    title: 'AI-Assisted Production',
    description: 'Integrating AI visual tools to expand concept development and scenes whenever a project calls for it.',
    tools: 'Concept Frames · Visual Extensions',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Concept & Direction',
    summary: 'Align on the goal, sharpen the opening hook, and decide what viewers need to feel or do.',
    details:
      'Every cut starts before the timeline opens. We clarify your audience, key message, platform format, and the visual references that fit your brand.',
    deliverable: 'Creative brief, hook options, and script outline',
  },
  {
    number: '02',
    title: 'Production',
    summary: 'Plan and shoot clean footage on-site or organize your existing media into a clear narrative.',
    details:
      'Whether capturing mobile cinematography on location in Cairo or receiving raw footage remotely from Riyadh or YouTube creators, assets are logged for smooth pacing.',
    deliverable: 'Organized footage, A-roll/B-roll select map',
  },
  {
    number: '03',
    title: 'Post-Production',
    summary: 'Shape the edit, dial in sound design and color, and layer motion graphics or AI visuals where useful.',
    details:
      'Working primarily in DaVinci Resolve and Premiere Pro, I refine rhythm, dialogue clarity, dynamic captions, transitions, and visual cohesion.',
    deliverable: 'Review cut with color, sound, and captions',
  },
  {
    number: '04',
    title: 'Delivery',
    summary: 'Export platform-native masters sized, graded, and loudness-matched for maximum clarity.',
    details:
      'Final files arrive ready for Instagram Reels, TikTok, YouTube Shorts, or widescreen 16:9 publishing with revisions folded in cleanly.',
    deliverable: 'Platform-ready exports in target aspect ratios',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Freelance Video Editor & Mobile Videographer',
    organization: 'Egypt & Saudi Arabia (Remote & On-Site)',
    period: 'Oct 2025 – Present',
    location: 'Cairo / Riyadh',
    bullets: [
      'Edited luxury architectural showcases for VIZMU Studio (Riyadh) blending CGI integration, lighting polish, and rhythm editing.',
      'Produced end-to-end real estate reels for B Investment covering conversion scripting, on-site filming, AI visuals, and color grading.',
      'Delivered 2 event-coverage videos for Box Production (PC Prime Group / Boman at EIEC) plus product reels for Fengany Egypt and Eugenie Café.',
      'Created vertical fashion & retail reels and provided consistent long-form editing for two YouTube creators (40K+ subscribers each).',
    ],
  },
  {
    role: 'Content Creator & Video Editing Educator',
    organization: '@kamalpov_ · TikTok & Instagram',
    period: 'Jul 2026 – Present',
    location: 'Digital Platforms',
    bullets: [
      'Grew a personal brand of 3,200+ followers (2,537 TikTok · 668 Instagram) and 190K+ TikTok views across 15 published videos.',
      'Reached 144.1K views & 1,664 saves on a pinned intro reel, 10.1K on a Q&A, 9.2K on an iPhone shoot, and 374 comments on an Instagram workflow reel.',
      'Converted organic educational content directly into inbound freelance editing and short-form production leads.',
    ],
  },
];

export const SKILLS_MATRIX = [
  {
    label: 'Editing & Post-Production',
    value:
      'DaVinci Resolve (Magic Mask, VFX, Color Grading, Workflow Shortcuts, Sound Design) · Adobe Premiere Pro · CapCut · Adobe Photoshop · Soundly Place It',
  },
  {
    label: 'Production & Storytelling',
    value:
      'Mobile Videography (iPhone Cinematic Shooting) · On-Site Filming & Event Coverage · Hook & Conversion Scriptwriting · Rhythm-Based Editing · AI Visual Integration · Dynamic Captions',
  },
  {
    label: 'Formats & Platforms',
    value:
      'Instagram Reels · TikTok · YouTube Shorts · YouTube Long-Form · Brand Promos · Real Estate & Hospitality Campaigns',
  },
  {
    label: 'Languages',
    value: 'Arabic (Native) · English',
  },
];

export const EDUCATION = [
  {
    title: 'Bachelor of Arts (B.A.) in Hebrew Language & Literature',
    institution: 'Faculty of Arts, Ain Shams University — Cairo, Egypt',
    period: '2019 – 2023',
  },
  {
    title: 'Specialized Online Training (Udemy)',
    institution: 'Video Editing, Cinematography / Videography, and Color Grading',
    period: 'Continuous Learning',
  },
];

export const TOOL_LIST = [
  'DaVinci Resolve',
  'Adobe Premiere Pro',
  'CapCut',
  'Adobe Photoshop',
  'Soundly',
  'AI Visual Tools',
  'iPhone Cinematography',
  'Microsoft Office',
];

export const SERVICE_OPTIONS = [
  'Commercial Reels',
  'Real Estate Campaign',
  'Product & Coffee Video',
  'Event Coverage',
  'YouTube Long-Form Editing',
  'Monthly Editing Retainer',
];

export const MARQUEE_ITEMS = [
  'Commercial Production',
  'Mobile Cinematography',
  'DaVinci Resolve',
  'Color Grading',
  'Rhythm-Based Editing',
  'VFX & Magic Mask',
  'AI-Assisted Visuals',
  'Cairo & Riyadh',
];
