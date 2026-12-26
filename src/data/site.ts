/** Identity, contact and navigation. Edit here; every page picks up the change. */
export const site = {
  name: 'Mingshuo Liu',
  url: 'https://mingshuostat.github.io/',
  description:
    'Mingshuo Liu is a Stanford postdoctoral scholar working on scientific knowledge graphs, higher education, and autonomous research.',
  /** Public contact address. Email links are hidden if this is empty. */
  email: 'mingshuostat@gmail.com',
  googleSiteVerification: 'exn1jIKXRvOFve7C4okBmcTUWaTHagAgCEiXd061x5c',
  /** Mission statement, worded by the owner. Do not paraphrase. */
  statement:
    'My goal is to build the infrastructure for the future of science: organizing humanity’s scientific knowledge and developing autonomous agents for long-horizon scientific research.',
};

/**
 * Shown in the homepage introduction.
 * The "Co-founder" line was approved for public use by the owner on 2026-12-25.
 * It is deliberately left out of page metadata and structured data.
 */
export const affiliations = [
  {
    role: 'Postdoctoral Scholar at',
    org: 'Stanford University',
    url: 'https://profiles.stanford.edu/mingshuo-liu',
  },
  { role: 'Co-founder of', org: 'EulerVertex', url: 'https://www.eulervertex.com/' },
];

export interface NavLink {
  label: string;
  url: string;
}

const emailLink: NavLink[] = site.email ? [{ label: 'Email', url: `mailto:${site.email}` }] : [];
const linkedInLink: NavLink = {
  label: 'LinkedIn',
  url: 'https://www.linkedin.com/in/stat-mingshuo/',
};

/** Homepage utility links. Add `{ label: 'CV', url: '/files/…pdf' }` once a current CV exists. */
export const profileLinks: NavLink[] = [
  ...emailLink,
  { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=r6Ui9qoAAAAJ' },
  { label: 'GitHub', url: 'https://github.com/mingshuostat' },
  linkedInLink,
];

export const footerLinks: NavLink[] = [...emailLink, linkedInLink];

export const nav = [
  { label: 'Research', href: '/research/' },
  { label: 'Publications', href: '/publications/' },
  { label: 'Awards and Service', href: '/awards/' },
  { label: 'Follow My Lens', href: '/photograph/' },
];

export const links = {
  eulerVertex: 'https://www.eulervertex.com/',
  knowledgeGraph: 'https://www.eulervertex.com/knowledge-graph',
  seekPaper: 'https://arxiv.org/abs/2612.16233',
  seekRepo: 'https://github.com/EulerVertex-opensource/SEEK',
  rhProject: 'https://github.com/EulerVertex-opensource/SEEK-Riemann-Hypothesis',
  rhGuide:
    'https://github.com/EulerVertex-opensource/SEEK-Riemann-Hypothesis/blob/main/exposition-from-lean/main_guide.pdf',
  grhLean: 'https://github.com/lsernau/grh-lean',
  luTian: 'https://statistics.stanford.edu/people/lu-tian',
  haoChen: 'https://anson.ucdavis.edu/~haochen/index.html',
  doudouZhou: 'https://doudouzhou.github.io/',
  milesLopes: 'https://anson.ucdavis.edu/~melopes/',
};
