/** Old directory-style URLs that now live elsewhere. See docs/MIGRATION_MAP.md. */
export const legacyRoutes: Record<string, { to: string; label: string }> = {
  talks: { to: '/awards/#talks', label: 'Invited & Conference Talks' },
  teaching: { to: '/awards/#teaching', label: 'Teaching' },
  about: { to: '/', label: 'Home' },
  cv: { to: '/', label: 'Home' },
  resume: { to: '/', label: 'Home' },
};
