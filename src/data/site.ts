export const site = {
  name: 'Noah Okada',
  title: 'Noah Okada',
  description:
    'Noah Okada is a PhD student in neuroscience at Caltech studying emotion and cognition across humans and AI, and building tools that help people think and work better.',
  // Public contact links chosen by Noah. No email or phone is published.
  links: [
    { label: 'Scholar', href: 'https://scholar.google.com/citations?user=LJiZIcMAAAAJ&hl=en' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/noah-okada-7a5168184/' },
    { label: 'GitHub', href: 'https://github.com/nssokada' },
  ],
  // Typeface mode, chosen by Noah: 'mixed' (see the Typefaces section of src/styles/global.css):
  //   'mixed'   Newsreader for prose, titles and link rows; Helvetica for menu, labels, dates, metadata
  //   'display' Newsreader for titles only, Helvetica for everything else
  //   'sans'    Helvetica everywhere      'serif'  Newsreader everywhere
  font: 'mixed' as 'mixed' | 'display' | 'sans' | 'serif',
  // Noah's lab, linked from the introduction. Name as the lab's own site gives it; URL is the
  // one Caltech's directory lists for Dean Mobbs.
  advisor: 'Dean Mobbs',
  lab: { label: 'Caltech Affect Lab', href: 'https://www.deanmobbslab.com/' },
  // What "cognition" in the introduction resolves to on hover (chosen by Noah).
  cognitionPhrase: 'memory · language',
  // Backdrop behind the homepage introduction:
  //   'dots'        a faint grid of dots, strongest in the middle, fading out toward the edges
  //   'dots-light'  the same grid, lighter and sparser
  //   'dots-ring'   the reverse: clear in the middle, the dots gather toward the edges
  //   'gradient'    the soft two-color wash
  //   'none'        nothing
  backdrop: 'dots-ring' as 'dots' | 'dots-light' | 'dots-ring' | 'gradient' | 'none',
  // The portrait: 'dots' (a cloud of tiny dots that becomes the photo on hover or tap),
  // 'plain' (the photo in a circle) or 'none'.
  portrait: 'dots' as 'dots' | 'plain' | 'none',
  // Where it sits: 'corner' (top right of the introduction), 'above' (above the name)
  // or 'beside' (small, on the name's line).
  portraitPlace: 'corner' as 'corner' | 'above' | 'beside',
  // The square tiles: 'theme' (ink on the page color: black on white in light, white on
  // black in dark) or 'black' (always black with white lines).
  tiles: 'theme' as 'theme' | 'black',
  // How the introduction sits: 'center' (one centered column) or 'left' (left-aligned,
  // a little wider).
  intro: 'left' as 'center' | 'left',
  // Accent color pair, used faintly on project thumbnails that have no image.
  // Defined in src/styles/global.css: 'ember', 'dusk', 'sage', 'sand', 'ink'.
  palette: 'dusk' as 'ember' | 'dusk' | 'sage' | 'sand' | 'ink',
  // Project pages: 'brief' shows each project's abstract, role, collaborators and papers;
  // 'full' shows the whole story from the project's .mdx (walkthroughs, figures, results).
  // `npm run dev` always shows the full pages, so the stories can be worked on while the
  // published site stays brief. PROJECT_PAGES=brief or =full on the command line overrides both.
  projectPages: 'brief' as 'brief' | 'full',
  // Visitor counts via GoatCounter (privacy-friendly: no cookies, no personal data).
  // Set this to the site code chosen at sign-up (the "mycode" in mycode.goatcounter.com)
  // to turn counting on; null = off. Only the published site counts, never the preview.
  goatcounter: null as string | null,
  // Public CV file placed in /public (e.g. "noah-okada-cv.pdf"); it then leads the link row.
  // Must be a public version: no phone number or email. Null = not offered.
  cvFile: 'noah-okada-cv.pdf' as string | null,
};

// Menu order. `also` lists other top-level sections that count as part of an item
// (project pages live under /projects/ but belong to research).
export const nav = [
  { label: 'home', path: '/' },
  { label: 'updates', path: '/updates/' },
  { label: 'research', path: '/research/', also: ['/projects/'] },
  { label: 'publications', path: '/publications/' },
  // Held back for the first round of review: thoughts (pages still built, just unlisted)
  // and tools (page parked at src/pages/_tools.astro). To bring them back, add
  // { label: 'thoughts', path: '/thoughts/' } after home and { label: 'tools', path: '/tools/' }
  // here, and rename _tools.astro to tools.astro.
];
