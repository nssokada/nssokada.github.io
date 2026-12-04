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
    { date: '2022-04-01', label: 'Named a Goldwater Scholar', kind: 'learning' },
    { date: '2022-12-01', label: 'Named a Quad Fellow, in the inaugural cohort', kind: 'learning' },
    { date: '2023-05-01', label: 'Graduated from Emory', kind: 'learning' },
    { date: '2023-09-01', label: 'Started the PhD at Caltech', kind: 'work' },
    { date: '2024-02-01', label: 'Hertz Fellowship finalist', kind: 'learning' },
    { date: '2024-10-01', label: 'Quad Fellowship Summit, Washington DC', kind: 'life' },
    { date: '2025-06-01', label: 'Venture Fellow at Caltech OTTCP', kind: 'work' },
    { date: '2026-11-01', label: 'First paper on LLM agents accepted', kind: 'work' },
  ] as { date: string; label: string; kind: 'work' | 'learning' | 'life'; color?: string }[],
};
