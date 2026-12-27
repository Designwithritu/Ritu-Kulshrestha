// ─── The scrapbook canvas on the About page ─────────────────────────────────
// Each entry in `stories` is one cluster on the canvas, placed left to right.
//
// To add a story (or a design process), copy a block and add items to it:
//   photo(file, caption, width, 'w/h')   file = public/img/scrapbook/<file>.webp
//   note(['line one', 'line two'])       sticky note
//   aside(['handwritten', 'words'])      loose handwriting
//   stamp(file, 'LABEL')                 postage stamp
//
// Items arrange themselves in columns, so you don't need to position anything.
// To pin one somewhere exact, add x and y:  { ...note(['hi']), x: 40, y: 200 }

const RED = 'var(--color-gel-pen)' // blue gel-pen ink (kept under the old name)
const PINK = 'var(--color-gel-pen)'

const photo = (file, caption, width = 260, ratio = '3/4', tape = 'var(--color-tape-lime)') => ({ type: 'photo', file, caption, width, ratio, tape })
const note = (lines, bg = 'var(--color-note-yellow)', width = 220) => ({ type: 'note', lines, bg, width })
const aside = (lines, color = RED, width = 240) => ({ type: 'aside', lines, color, width })
const stamp = (file, label) => ({ type: 'stamp', file, label, width: 140 })

const LIME = 'var(--color-tape-lime)'

export const stories = [
  {
    id: 'hello',
    label: 'hello',
    items: [{ type: 'intro', width: 610 }],
  },
  {
    id: 'jaipur',
    label: 'jaipur',
    items: [
      photo('jaipur-carved-brackets', 'carved brackets!! look up', 270),
      note(['note to self:', 'look up more.', 'the good stuff is', 'above the shop signs']),
      photo('jaipur-after-rain', 'after the rain', 230, '3/4', LIME),
      photo('jaipur-marigolds', 'marigolds, piles of them', 250),
      photo('jaipur-terracotta-portrait', 'coffee, terracotta, happy', 230, '2/3', LIME),
      stamp('jaipur-stamp', 'JAIPUR'),
      photo('jaipur-pencil-study', 'pencil first...', 300, '6/5'),
      aside(['→ then terracotta,', 'window by window']),
      photo('jaipur-paint-study', '...paint later', 270, '4/5', LIME),
      note(['tiny windows:', 'too many.', 'would do again.'], 'var(--color-note-pink)'),
    ],
  },
  {
    id: 'mumbai',
    label: 'mumbai',
    items: [
      photo('mumbai-doodle', 'Mumbai, all at once', 420, '5/4'),
      photo('mumbai-line-sketches', 'wobbly lines allowed', 360, '4/3', LIME),
      photo('mumbai-taj-portrait', 'hello, Taj!', 260),
      photo('mumbai-red-ink', 'red ink day', 240),
      note(['sea air,', 'old stone,', 'too many photos.'], 'var(--color-pastel-aqua)'),
      stamp('mumbai-doodle', 'MUMBAI'),
    ],
  },
  {
    id: 'making',
    label: 'bags + clay',
    items: [
      photo('clay-bag', 'attempt: a bag', 230),
      photo('clay-bag-with-pens', 'it holds pens now!', 260, '3/4', LIME),
      note(['pottery = new hobby.', 'clay under nails,', 'zero regrets'], 'var(--color-note-green)'),
      photo('clay-mould-shelf', 'shelf of moulds', 220),
      note(['lopsided is', 'a style.'], 'var(--color-note-pink)'),
      photo('clay-blue-pottery-notes', 'blue pottery, in blue pen', 250),
    ],
  },
  {
    id: 'colour',
    label: 'colour',
    items: [
      photo('colour-green-pour', 'green won', 240),
      photo('colour-road-painting', 'a road, very small', 260, '4/5'),
      aside(['colour tests', '(half are accidents)'], PINK),
      note(['spill first,', 'decide later.']),
      photo('colour-pizza-painting', 'extra stripes please', 250, '3/4', LIME),
    ],
  },
  {
    id: 'journals',
    label: 'journals',
    items: [
      photo('journal-stack', 'the hoard (part of it)', 290),
      note(['water got here.', '~it said something', '~very important', '...probably'], 'var(--color-note-yellow)', 240),
      photo('journal-crinkled-pages', 'crinkly pages = best pages', 240),
      photo('journal-cold-brew', 'cold brew, warm pages', 240),
      note(['new journal =', 'new personality.'], 'var(--color-note-green)'),
      photo('journal-window-view', 'a frame inside a frame', 260, '3/4', LIME),
    ],
  },
  {
    id: 'happy',
    label: 'happy things',
    items: [{ type: 'map', width: 900 }],
  },
  {
    id: 'walls',
    label: 'old walls',
    items: [
      photo('walls-reader', 'quiet corner', 260, '4/5'),
      photo('walls-chandelier', 'two chairs, one chandelier', 260, '5/7', LIME),
      photo('walls-chair', 'one chair, so much wall', 230, '9/16'),
      photo('walls-rust', 'rust meets blue', 260, '5/7', LIME),
      aside(['saved, not shot by me.', 'peeling paint gets me', 'every time.'], RED, 270),
      note(['texture > perfect.'], 'var(--color-note-pink)'),
    ],
  },
  {
    id: 'interiors',
    label: 'exhibition',
    items: [
      photo('interiors-exhibition', 'exhibition day', 300, '4/5'),
      note(['sketch first,', 'then build.'], 'var(--color-note-green)'),
      photo('interiors-kitchen-sketch', 'planned in red pen', 250, '9/16', LIME),
    ],
  },
  {
    id: 'end',
    label: 'the end?',
    items: [
      photo('end-filter-coffee', 'fuel', 230, '4/5'),
      photo('end-succulent', 'tiny green roommate', 260, '1/1', LIME),
      photo('end-evening-portrait', 'in wild company', 240, '2/3'),
      photo('end-friends', 'my people', 340, '4/3'),
      { ...photo('team-editor-suite-note', 'from my team at The Editor Suite', 380, '4/5', LIME), alt: 'A note from the team: “We honestly just love watching you be in your zone… when you sit down to ideate, you absolutely kill it. Thank you for always being the one who speaks actual sense.”' },
      note(['say hi.', 'bring coffee.'], 'var(--color-pastel-aqua)'),
      aside(['the end.', '(not really,', "there's another page)"]),
    ],
  },
]

export const intro = { tags: ['sketch', 'clay', 'paint', 'coffee', 'dogs', 'prints', 'journals', 'jaipur'] }

export const happyThings = [
  'sketching streets', 'new clay things', 'blank journals', 'clashing prints', 'pink gel pens',
  'comics', 'old doorways', 'colour accidents', 'coffee', 'dogs!!',
]
