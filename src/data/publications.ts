/**
 * The single source of truth for publications and software.
 * Newest first within each group, by official publication or acceptance date.
 * `*` marks equal contribution or alphabetical order, exactly as recorded on the
 * original site; never infer it.
 */
export interface Author {
  name: string;
  isOwner?: boolean;
  marker?: '*';
}

export interface Publication {
  id: string;
  title: string;
  authors: Author[];
  /** Omit when the final year is not known; put the status in `note`. */
  year?: number;
  status: 'published' | 'accepted' | 'preprint';
  venue?: string;
  /** Status wording shown after the venue, e.g. "accepted". */
  note?: string;
  links: { label: string; url: string }[];
}

const a = (name: string, marker?: '*'): Author => ({ name, marker });
const me = (marker?: '*'): Author => ({ name: 'Liu, M.', isOwner: true, marker });
const arxiv = (id: string) => ({ label: 'arXiv', url: `https://arxiv.org/abs/${id}` });
const cran = (label: string, name: string) => ({
  label,
  url: `https://cran.r-project.org/web/packages/${name}/index.html`,
});
const github = (label: string, repo: string) => ({ label, url: `https://github.com/${repo}` });

export const publications: Publication[] = [
  {
    id: 'mates',
    title: 'MATES: Multi-view Aggregated Two-Sample Test',
    authors: [a('Cai, Z.', '*'), a('Fei, W.', '*'), me('*'), a('Zhou, D.', '*')],
    year: 2026,
    status: 'published',
    venue: 'Journal of the American Statistical Association',
    links: [
      {
        label: 'Paper',
        url: 'https://www.tandfonline.com/doi/full/10.1080/01621459.2026.2776109',
      },
      cran('R Package', 'MATES'),
    ],
  },
  {
    id: 'robust-max',
    title: 'Robust Max Statistics for High-Dimensional Inference',
    authors: [me(), a('Lopes, M.E.')],
    status: 'accepted',
    venue: 'Statistica Sinica',
    note: 'to appear, 2026+',
    links: [{ label: 'Paper', url: 'https://doi.org/10.5705/ss.202025.0036' }, arxiv('2409.16683')],
  },
  {
    id: 'single-index-bandits',
    title:
      'Single Index Bandits: Generalized Linear Contextual Bandits with Unknown Reward Functions',
    authors: [
      a('Kang, Y.'),
      me(),
      a('Yi, B.'),
      a('Lyu, J.'),
      a('Zhang, Z.'),
      a('Zhou, D.'),
      a('Li, Y.'),
    ],
    year: 2026,
    status: 'published',
    venue: 'ICLR',
    links: [
      {
        label: 'Paper',
        url: 'https://proceedings.iclr.cc/paper_files/paper/2026/hash/12da92b7c64176eb6eb6ad0ae31554fd-Abstract-Conference.html',
      },
      arxiv('2506.12751'),
    ],
  },
  {
    id: 'goal',
    title: 'GOAL: Cost-aware Generated-Output Acquisition with Local Gating for M-Estimation',
    authors: [a('Lyu, L.', '*'), a('Xie, J.', '*'), a('Han, Z.'), me(), a('Li, S.'), a('Zhou, D.')],
    year: 2026,
    status: 'preprint',
    links: [arxiv('2612.34394')],
  },
  {
    id: 'seek-math',
    title: 'SEEK-MATH: Engineering Long-Term Mathematical Research with Humans and AI',
    authors: [
      me('*'),
      a('Peng, X.', '*'),
      a('Wang, T.', '*'),
      a('Wang, X.', '*'),
      a('Zhuang, X.'),
      a('Lei, L.'),
      a('Tian, L.'),
    ],
    year: 2026,
    status: 'preprint',
    links: [arxiv('2612.16233'), github('Code', 'EulerVertex-opensource/SEEK')],
  },
  {
    id: 'conditional-mean-independence',
    title:
      'Graph-Based Testing of Conditional Mean Independence with Applications to Large Language Model Evaluation',
    authors: [me('*'), a('Zhu, Q.', '*'), a('Liao, J.'), a('Tian, L.'), a('Zhou, D.')],
    year: 2026,
    status: 'preprint',
    links: [arxiv('2611.01773')],
  },
  {
    id: 'change-point',
    title: 'Graph-Based Change-Point Detection for Partially Observed High-Dimensional Data',
    authors: [me(), a('Chen, H.')],
    year: 2026,
    status: 'preprint',
    links: [arxiv('2609.06550')],
  },
  {
    id: 'ic-model',
    title: 'A Goodness-of-Fit Test for Independent Component Models in High Dimensions',
    authors: [me(), a('Wang, S.'), a('Lopes, M.E.')],
    year: 2026,
    status: 'preprint',
    links: [arxiv('2605.20099'), github('Code', 'mingshuostat/ic-model-test')],
  },
  {
    id: 'trainable-centrality',
    title: 'A Trainable Centrality Framework for Modern Data',
    authors: [a('Vu, M.D.', '*'), me('*'), a('Zhou, D.')],
    year: 2025,
    status: 'preprint',
    links: [arxiv('2511.22959')],
  },
  {
    id: 'wise',
    title: 'WISE: A Weighted Similarity Aggregation Test for Serial Independence',
    authors: [a('Zhu, Q.', '*'), me('*'), a('Han, Y.'), a('Zhou, D.')],
    year: 2025,
    status: 'preprint',
    links: [arxiv('2509.05678'), cran('R Package', 'SimIndep')],
  },
  {
    id: 'generalized-independence',
    title: 'Generalized Independence Test',
    authors: [me('*'), a('Zhou, D.', '*'), a('Chen, H.')],
    year: 2024,
    status: 'preprint',
    links: [arxiv('2409.07745'), github('Code', 'mingshuostat/generalized-independence-test')],
  },
];

export interface Software {
  name: string;
  kind: string;
  description: string;
  link: { label: string; url: string };
}

export const software: Software[] = [
  {
    name: 'SEEK',
    kind: 'Research software',
    description:
      'The Science Exploration Engine Kernel and SEEK-MATH, its current implementation for mathematics: an open-source engineering pipeline for long-term mathematical research.',
    link: github('Code', 'EulerVertex-opensource/SEEK'),
  },
  {
    name: 'Riemann Hypothesis: Lean-to-Natural-Language Exposition',
    kind: 'Research project',
    description:
      'A SEEK-MATH project translating an existing Lean formalization into natural-language mathematics. It is exposition, not a new proof, and has not been refereed.',
    link: github('Project', 'EulerVertex-opensource/SEEK-Riemann-Hypothesis'),
  },
  {
    name: 'SimIndep',
    kind: 'R package',
    description: 'Implements the WISE test for detecting serial dependence.',
    link: cran('CRAN', 'SimIndep'),
  },
  {
    name: 'MATES',
    kind: 'R package',
    description:
      'Implements the Multi-view Aggregated Two-Sample (MATES) test for testing equality of two multivariate distributions.',
    link: cran('CRAN', 'MATES'),
  },
];
