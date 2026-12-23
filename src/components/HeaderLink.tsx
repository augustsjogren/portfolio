import type { PropsWithChildren } from 'react';
import { Link, matchPath, useLocation } from 'react-router-dom';
import styles from './headerLink.module.css';

type HeaderLinkProps = PropsWithChildren<{
  to: string;
  /** Extra path prefixes (and their sub-paths) that also mark this link active. */
  activeFor?: string[];
}>;

export const HeaderLink = ({ children, to, activeFor = [] }: HeaderLinkProps) => {
  const { pathname } = useLocation();
  const isPage = Boolean(matchPath({ path: to, end: true }, pathname));
  const activeSection = Boolean(
    matchPath({ path: to, end: to === '/' }, pathname)
  );
  const activeElsewhere = activeFor.some((path) =>
    matchPath({ path, end: false }, pathname)
  );

  const isActive = activeSection || activeElsewhere;

  return (
    <Link
      to={to}
      aria-current={isPage ? 'page' : isActive ? 'location' : undefined}
      className={[isActive ? styles.active : '', styles['header-link']].join(' ')}
    >
      {children}
    </Link>
  );
};
