// Single source of truth for profile copy. Edit here, not in components.

export const profile = {
  name: 'Ritu Kulshrestha',
  role: 'Product Designer',
  location: 'Bangalore, India',
  country: 'India',
  workMode: 'Remote or relocation',
  // The one location line used across the site (also in index.html's description)
  locationLine: 'Bangalore, India · Open to remote or relocation',
  availability: 'Open to full-time Product & UX/UI roles',
  email: 'ritukulshrestha061@gmail.com',
  phone: '+91 8955765999',
  resume: '/Ritu-Kulshrestha-Resume.pdf',
  headline: 'I design products founders can sell and users can trust.',
  intro:
    'Product designer for product teams building e-commerce, SaaS and AI software. I turn ambiguous problems into clear, research-led products, from storefronts to B2B dashboards.',
}

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ritu-kulshrestha-a195a72a6' },
  { label: 'Behance', href: 'https://www.behance.net/ritukulshrestha' },
  { label: 'Medium', href: 'https://medium.com/@ritukulshrestha061' },
]

export const mailto = (subject = 'Hello Ritu') =>
  `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`

// Outcomes from the resume, each tied to where it happened.
export const proof = [
  { value: '+10%', pill: 'Bidsquare', label: 'checkout conversions on a white-label auction platform', source: 'SecurePaddle (Bidsquare)' },
  { value: '−25%', label: 'drop-off in missed buyer leads after fixing the inquiry flow', source: 'SecurePaddle (Bidsquare)' },
  { value: '+14%', label: 'new younger collectors after a storefront & brand refresh', source: 'SecurePaddle (Bidsquare)' },
  { value: '+35%', label: 'deeper product engagement through clearer UX copy', source: 'The Editor Suite' },
]

export const services = [
  {
    title: 'UX Audit',
    time: '1 week',
    body: 'A teardown of your product or landing page: where users stall, why, and a ranked list of fixes your team can ship next sprint.',
    includes: ['Heuristic + flow review', 'Recorded walkthrough', 'Prioritised fix list'],
  },
  {
    title: 'MVP Design Sprint',
    time: '2–4 weeks',
    body: 'From a rough idea to a tested, investor-ready prototype: research, flows, hi-fi UI and a developer-ready handoff.',
    includes: ['User interviews', 'Flows + wireframes', 'Interactive prototype', 'Dev handoff'],
  },
  {
    title: 'Shopify Storefront',
    time: '3–5 weeks',
    body: 'A story-led store that makes your brand land in seconds and a product page that answers buyers’ doubts before they leave.',
    includes: ['Homepage + PDP', 'Bundles & subscriptions UX', 'Conversion copy'],
  },
  {
    title: 'Design Partner',
    time: 'Monthly',
    body: 'Ongoing product design for teams without a designer: new features, design system upkeep and campaign visuals.',
    includes: ['Weekly cadence', 'Design system', 'Marketing visuals'],
  },
]

export const workflow = [
  {
    step: '01',
    title: 'Research',
    tools: ['Perplexity', 'Gemini', 'Claude'],
    output: 'Problem brief and journey map',
  },
  {
    step: '02',
    title: 'Generate',
    tools: ['Lovable', 'Google Stitch'],
    output: 'Flows and a clickable prototype',
  },
  {
    step: '03',
    title: 'Polish',
    tools: ['Figma', 'Figma Make', 'Framer'],
    output: 'Tokens, components and every state',
  },
  {
    step: '04',
    title: 'Ship',
    tools: ['Figma Make', 'Replit', 'Claude'],
    output: 'Developer-ready specs, then the live feature',
  },
]

export const experience = [
  {
    company: 'SecurePaddle (Bidsquare)',
    role: 'UI/UX Designer',
    period: 'Apr 2026 – Oct 2026',
    points: [
      'Interviewed 30 users across core demographic groups to assess brand perception and feature adoption, and found that senior power-users preferred a curated “Explore” discovery feature over buy/sell flows; turned the findings into UI/UX requirements.',
      'Redesigned the UI of white-label auction products around each auction house’s custom needs, with a 10% increase in conversions and a 25% reduction in missed leads.',
      'Created mockups for the Bidsquare brand refresh and a brand guide for the digital infrastructure to keep the product consistent across platforms; new young collectors increased by 14%.',
      'Managed stakeholder communication, feedback cycles and customisation requirements across multiple enterprise white-label products, improving team productivity by 30%.',
    ],
  },
  {
    company: 'The Editor Suite',
    role: 'UX/UI Designer',
    period: 'Jun 2025 – Mar 2026',
    points: [
      'Designed landing pages, responsive web experiences and mobile apps for 8+ business domains, validating concepts with interactive prototypes used to demo MVPs and gather investor feedback.',
      'Built and maintained design libraries and reusable components to keep white-label cloud and mobile products consistent, speeding up delivery by 25%.',
      'Wrote UX copy for brands, increasing product engagement time by 35%.',
      'Produced developer handoff documentation and aligned stakeholders on deliverables, reducing execution time by 20%.',
    ],
  },
  {
    company: 'Sosimtech',
    role: 'Product Design Intern',
    period: 'Sep 2024 – Mar 2025',
    points: [
      'Owned 0-to-1 UX for Ecom Suite, an enterprise commerce management platform covering inventory, vendors, payments and reporting, working from product requirement documents (PRDs) to interactive prototypes.',
      'Validated 8+ core user flows through interactive prototypes, heuristic evaluations and usability testing, and fixed the usability issues found.',
    ],
  },
]

export const education = [
  { title: 'M.Des, User Experience Design', place: 'Vivekananda Global University, Jaipur', period: '2023 – 2025' },
  { title: 'B.Des, Interior Design', place: 'Manipal University, Jaipur', period: '2017 – 2021' },
]

export const certifications = ['Google UX Design Certification', 'Anthropic Academy course certificates', 'Lottie Animations']

// Tools that have a logo in public/logos/
export const toolLogos = {
  Figma: 'figma',
  'Claude Code': 'claude',
  React: 'react',
  Notion: 'notion',
  'Adobe Suite': 'adobe',
  GitHub: 'github',
  Perplexity: 'perplexity',
  Gemini: 'gemini',
  'Figma Make': 'figma-make',
  Framer: 'framer',
  Lovable: 'lovable',
  Replit: 'replit',
}

export const toolkit = ['Figma', 'Figma AI', 'Miro', 'Notion', 'Google Analytics', 'Claude Code', 'Lovable', 'Google Stitch', 'Adobe Firefly']

export const skills = {
  'Product and UX design': ['Product Design', 'UX Design', 'UI Design', 'Information Architecture', 'Interaction Design', 'Wireframing', 'Interactive Prototyping', 'Design Systems', 'Responsive Design', 'Human-Centered Design', 'Edge-Case Design', 'Developer Handoff', 'Agile Collaboration'],
  'Research and validation': ['User Interviews', 'Qualitative and Quantitative Research', 'Usability Testing', 'Heuristic Evaluation', 'A/B Testing', 'Competitor Benchmarking', 'Ethnography', 'Personas', 'Journey Mapping', 'Research Synthesis'],
  'Front-end and AI-assisted building': ['HTML', 'CSS', 'React', 'Vibe Coding'],
}
