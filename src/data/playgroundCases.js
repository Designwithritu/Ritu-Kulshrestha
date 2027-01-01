// Case studies that live in the Playground. They open at /playground/<slug> and, like
// the Playground itself, are only wired up on the local dev server for now.
// Images are in public/img/<slug>/.

// The DEV check keeps this text out of the published JavaScript.
export const playgroundCases = !import.meta.env.DEV ? [] : [
  {
    slug: 'spice-devis',
    name: 'Spice Devis',
    title: 'Making traditional Indian condiments feel fun, fresh and clickable',
    cardLine: 'E-commerce for Kasundi and Kanda Podi, with the warmth of Amma’s kitchen and a playful voice.',
    card: 'spice-devis/00-card',
    cardPosition: 'object-center',
    meta: [
      ['Project', 'E-commerce website'],
      ['Client', 'Spice Devis'],
      ['Product', 'Kasundi and Kanda Podi'],
      ['Scope', 'UI/UX, branding extension, copy and interaction'],
    ],
    tldr: {
      problem: 'Age-old condiments had to reach a digital-first audience without losing their desi quirk and authenticity.',
      approach: 'Designed a scrollable store for two core products, with storytelling in every section and a playful, pop-art voice.',
      result: 'A vibrant e-commerce design with one seamless flow between Kasundi and Kanda Podi.',
    },
    sections: [
      {
        heading: 'The objective',
        body: ['Spice Devis wanted to take the nostalgic warmth of “Amma’s kitchen” and wrap it in a modern, playful e-commerce experience.'],
        bullets: [
          'Build a full e-commerce platform for two core products.',
          'Make the storytelling spicy: fun to scroll, not just functional.',
          'Break traditional design rules, in a good way, to stand out.',
          'Drive curiosity and product exploration.',
        ],
        images: [{ k: 'spice-devis/01-cover', alt: 'Spice Devis cover with project type, industry, role and goal.' }],
      },
      {
        heading: 'What I learned about the audience',
        body: ['People don’t just buy chutneys or masalas. They buy stories and memories of home.'],
        bullets: [
          'Audience: urban millennials and foodies who love home-cooked nostalgia with a twist, and global Indians craving a cultural bite online.',
          'Competitor scan: many condiment websites were dull and uniform.',
          'Opportunity: bring desi fun, texture and storytelling into each section.',
        ],
      },
      {
        heading: 'A loud, warm identity',
        body: ['Turmeric yellow, lime and chilli red carry the palette, with a tall condensed headline face and custom icons. The tone: playful, punchy, nostalgic.'],
        images: [{ k: 'spice-devis/02-brand', alt: 'Colour palette, typography and iconography.' }],
      },
      {
        heading: 'Flavours that gossip',
        body: ['Each product introduces itself in plain, cheeky language, with a single “Add to Tray” action and a two-jar bundle.'],
        images: [{ k: 'spice-devis/03-shop', alt: 'Product listing with Kasundi, Kandi Podi and a two-jar bundle.' }],
      },
      {
        heading: 'Product page: story and facts together',
        body: ['Price, sizes and buy actions sit beside the story, followed by ingredients, where each is sourced from and its spice level.'],
        images: [{ k: 'spice-devis/04-product', alt: 'Kasundi product page with price, sizes, ingredients, sourcing and spice levels.' }],
      },
      {
        heading: 'Beyond the jar',
        body: ['Recipe stories, limited-edition merchandise, a comparison table and a “Masala Hotline” sign-up give people reasons to keep scrolling and come back.'],
        images: [{ k: 'spice-devis/05-extras', alt: 'Blog stories, merchandise, comparison table and newsletter sign-up.' }],
      },
    ],
  },
  {
    slug: 'gubbachhi',
    name: 'Gubbachhi',
    title: 'An e-commerce home for a heritage-inspired toy brand',
    cardLine: 'India-inspired toys, designed to help parents choose a meaningful gift with confidence.',
    card: 'gubbachhi/00-card',
    meta: [
      ['Client', 'Gubbachhi'],
      ['Platform', 'E-commerce website'],
      ['Scope', 'Web, UI and UX design'],
      ['Timeline', 'About 112 hours'],
    ],
    tldr: {
      problem: 'Gift buyers faced generic options, unsure age suitability and doubts about payment, delivery and quality.',
      approach: 'Ran discovery, UX, UI and implementation: client interview, competitor research, personas, prototyping, testing and a visual design system.',
      result: 'A responsive, accessible design that tells the brand’s story of Indian identity, sustainability and handmade craft.',
    },
    sections: [
      {
        heading: 'The brand',
        images: [{ k: 'gubbachhi/01-cover', alt: 'Gubbachhi storefront on a laptop, above the brand logo and crochet and pretend-play toys.' }],
      },
      {
        heading: 'Four phases',
        bullets: [
          'Discovery (4 hours): client interview, brand and niche immersion, competitor research.',
          'UX design (28 hours): research, segmentation, personas and key page prototyping.',
          'UI design (40 hours): visual design system, high-fidelity pages, responsive and accessibility work.',
          'Implementation (40 hours): prototype testing, feedback and final refinements for production.',
        ],
        images: [{ k: 'gubbachhi/02-process', alt: 'Timeline of the four phases and what each delivered.' }],
      },
      {
        heading: 'Colour and type',
        body: ['Aqua blue and sunset orange with black and white, set in Nunito for a friendly, readable voice.'],
        images: [{ k: 'gubbachhi/03-brand', alt: 'Colour palette, product frames and Nunito type specimen.' }],
      },
      {
        heading: 'Who it is for',
        body: ['The main audience is global Indian parents, conscious modern parents and gift buyers, with urban Indian parents second. The persona, Sandeep, is a 30-year-old sales manager in Dubai sending gifts to family in India.'],
        bullets: [
          'Wants meaningful, India-inspired gifts that look premium without being overpriced.',
          'Struggles with age suitability, generic options, international payment failures and unclear delivery.',
        ],
        images: [{ k: 'gubbachhi/04-audience', alt: 'Target audience and the Sandeep Menon user persona.' }],
      },
      {
        heading: 'The storefront',
        images: [
          { k: 'gubbachhi/05-screens', alt: 'Gubbachhi homepage on a laptop.' },
          { k: 'gubbachhi/06-screen-detail', alt: 'Gubbachhi product page on a laptop.' },
        ],
      },
      {
        heading: 'Outcome and takeaways',
        body: [
          'The redesigned story and visuals strengthened the sense of Indian identity, sustainability and craftsmanship, for deeper resonance with NRI parents and culture-conscious families.',
          'Visual cues for safety, materials, age and learning outcomes often reduced hesitation and built trust.',
          'Gifting is underserved but has huge potential, and product value must be communicated both visually and verbally.',
        ],
      },
    ],
  },
]
