/** Honors, service, talks and teaching for /awards/. Most recent first. */
export const awards = [
  {
    title: 'NSF Travel Award',
    detail: '2025 ICSA Applied Statistics Symposium',
    date: 'July 2025',
  },
  { title: 'Peter Hall Graduate Student Research Award', detail: 'UC Davis', date: 'May 2025' },
  {
    title: 'ICSA Student Paper Honorable Mentions',
    detail: '2025 ICSA Applied Statistics Symposium',
    date: 'May 2025',
  },
  {
    title: 'UC Davis Teaching Recognition Award',
    detail: 'Department of Statistics',
    date: 'May 2025, May 2023',
  },
  {
    title: 'UC Davis Alan Fenech Student Service Award',
    detail: 'Department of Statistics',
    date: 'May 2024',
  },
  {
    title: 'Summa Cum Laude Graduate',
    detail: 'Southern University of Science and Technology',
    date: 'June 2021',
  },
];

export const reviewing = [
  'IEEE Transactions on Information Theory',
  'Electronic Journal of Statistics',
  'Journal of Business & Economic Statistics',
  'Research Methods in Medicine & Health Sciences',
];

const jsm = 'Joint Statistical Meetings (JSM)';

export const talks = [
  {
    title: 'A Goodness-of-Fit Test for Independent Component Models in High Dimensions',
    venues: [{ event: jsm, place: 'Boston, MA', date: 'Aug 2026' }],
  },
  {
    title: 'Adaptive Two-Sample Test Using Graph-based Method',
    venues: [{ event: jsm, place: 'Nashville, TN', date: 'Aug 2025' }],
  },
  {
    title: 'Generalized Independence Test for Modern Data',
    venues: [
      {
        event: 'The 3rd Joint Conference on Statistics and Data Science in China',
        place: 'Hangzhou, China',
        date: 'Jul 2025',
      },
      { event: 'ICSA China Conference', place: 'Zhuhai, China', date: 'Jun 2025' },
      {
        event: 'ICSA Applied Statistics Symposium',
        place: 'Storrs, Connecticut',
        date: 'Jun 2025',
      },
      { event: jsm, place: 'Portland, OR', date: 'Aug 2024' },
    ],
  },
  {
    title: 'Robust Max Statistics for High-Dimensional Inference',
    venues: [
      {
        event: 'Southern University of Science and Technology (SUSTech)',
        place: 'Shenzhen, China',
        date: 'Jun 2024',
      },
    ],
  },
  {
    title: 'Graph-based Methods on High-dimensional Missing Data Change-point Detection',
    venues: [{ event: jsm, place: 'Toronto, Canada', date: 'Aug 2023' }],
  },
];

export const teaching = {
  role: 'Teaching Assistant at UC Davis',
  groups: [
    {
      level: 'Undergraduate courses',
      courses: [
        ['STA 13', 'Elementary Statistics'],
        ['STA 32', 'Gateway to Statistical Data Science'],
        ['STA 35B', 'Statistical Data Science II'],
        ['STA 100', 'Applied Statistics for Biological Sciences'],
        ['STA 103', 'Applied Statistics for Business and Economics'],
        ['STA 106', 'Applied Statistical Methods: Analysis of Variance'],
        ['STA 108', 'Applied Statistical Methods: Regression Analysis'],
        ['STA 130A', 'Mathematical Statistics: Brief Course'],
      ],
    },
    {
      level: 'Graduate courses',
      courses: [
        ['STA 200A', 'Introduction to Probability Theory'],
        ['STA 231C', 'Mathematical Statistics III (High-Dimensional Statistics)'],
        ['STA 232B', 'Applied Statistics II'],
      ],
    },
  ],
};
