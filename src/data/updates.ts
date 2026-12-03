// Short dated notes, newest first. The homepage shows the latest five; /updates/ shows
// all of them as a timeline grouped by year. Only the year is displayed.
// `date` is "YYYY" or "YYYY-MM" (the month is kept for the record but not shown).
// Keep the entries in order by hand: the order within a year is the order written here.
// `text` may contain Markdown links: [label](/path/ or https://…).
export interface Update {
  date: string;
  text: string;
}

export const updates: Update[] = [
  {
    date: '2026',
    text: '[Do LLM agents compromise like humans?](https://arxiv.org/abs/2611.29069) was accepted to the SocialAgent workshop at NeurIPS 2026.',
  },
  {
    date: '2025-06',
    text: 'Spent the summer as a [Venture Fellow](https://innovation.caltech.edu/entrepreneurship/ottcp-summer-internship#2025-cohort) with the Caltech Office of Technology Transfer and Caltech Seed Fund.',
  },
  {
    date: '2025',
    text: 'Joined the Board of Directors of Caltech Student-Faculty Programs (SURF).',
  },
  {
    date: '2024-10',
    text: 'Traveled to Washington, DC for the [Quad Fellowship Summit](https://www.iie.org/blog/2024-quad-fellowship-summit-fostering-global-stem-leadership/) as a Senior Fellow.',
  },
  {
    date: '2024-02',
    text: 'Named a [Hertz Fellowship finalist](https://www.newswise.com/articles/45-finalists-named-for-the-2024-hertz-fellowships).',
  },
  {
    date: '2024',
    text: 'Became a Residential Associate for Blacker House at Caltech.',
  },
  {
    date: '2023-10',
    text: 'Our [virtual reality paradigm for memory research](/projects/deja-vu-vr-memory/) is out in Behavior Research Methods.',
  },
  {
    date: '2023-09',
    text: 'Started a PhD at Caltech, working with Dean Mobbs, supported by an NSF Graduate Research Fellowship.',
  },
  {
    date: '2023',
    text: 'Graduated from Emory University with a B.S. in Neuroscience, summa cum laude, and a B.A. in Computer Science.',
  },
  {
    date: '2022-12',
    text: 'Named a [Quad Fellow](https://news.emory.edu/stories/2022/12/emorys-noah-okada-named-quad-fellow-work-applying-ai-neuroscience-research), part of the fellowship\'s inaugural cohort.',
  },
  {
    date: '2022-04',
    text: 'Named a [Goldwater Scholar](https://news.emory.edu/stories/2022/04/three-emory-college-juniors-named-2022-goldwater-scholars).',
  },
];
