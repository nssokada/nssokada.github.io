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
  // Each kind has a color: 'work' is the first accent, 'learning' the second, 'life' the
  // sage green. Add kinds freely; give each a color in LifeWeeks.astro.
  moments: [
    // Big things in life, not the awards and fellowships (those are on /updates/).
    { date: '2017-01-09', label: 'A concussion: the brain injury that set me on the road to neuroscience', kind: 'life' },
    { date: '2019-08-26', label: 'Started at Emory', kind: 'learning' },
    { date: '2023-05-01', label: 'Graduated from Emory', kind: 'learning' },
    { date: '2023-09-01', label: 'Started the PhD at Caltech', kind: 'work' },
    // { date: 'YYYY-MM-DD', label: 'Finished my first Ironman', kind: 'life' },
    { date: '2026-04-18', label: 'Got engaged to Jenny', kind: 'life' },
  ] as { date: string; label: string; kind: 'work' | 'learning' | 'life'; color?: string }[],
};
