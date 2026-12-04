// The life-in-weeks calendar (src/components/LifeWeeks.astro, shown by the thought
// "Four thousand weeks"). One dot per week; 90 years of them.
//
// `birth` is the start of the first week: the Monday of the week of birth, not the day
// itself, so the exact date is not published (the page source carries this value).
// `moments` are the weeks to color. Dates are ISO (YYYY-MM-DD). `kind` picks the color
// (see LifeWeeks.astro); a `color` of your own overrides it.
export const life = {
  birth: '2001-05-28',
  years: 90,
  // Each kind has a color: 'work' is the first accent, 'education' the second, 'life' the
  // sage green. The colors stay in the dark theme too (see LifeWeeks.astro). Add kinds
  // freely; give each a color there.
  moments: [
    // Big things in life, not the awards and fellowships (those are on /updates/).
    { date: '2017-01-09', label: 'The brain injury that set me on the road to neuroscience', kind: 'life' },
    { date: '2019-08-28', label: 'Started at Emory', kind: 'education' }, // first day of classes, fall 2019
    { date: '2023-05-01', label: 'Graduated from Emory', kind: 'education' },
    { date: '2023-09-01', label: 'Started the PhD at Caltech', kind: 'work' },
    { date: '2025-03-16', label: 'Finished my first marathon, the LA Marathon', kind: 'life' },
    { date: '2026-04-18', label: 'Finished my first Ironman and got engaged to Jenny', kind: 'life' },
  ] as { date: string; label: string; kind: 'work' | 'education' | 'life'; color?: string }[],
};
