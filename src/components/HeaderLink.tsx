import type { PropsWithChildren } from 'react';
import { matchPath, NavLink, useLocation } from 'react-router-dom';
import styles from './headerLink.module.css';

type HeaderLinkProps = PropsWithChildren<{
  to: string;
  /** Extra path prefixes (and their sub-paths) that also mark this link active. */
  activeFor?: string[];
}>;

export const HeaderLink = ({ children, to, activeFor = [] }: HeaderLinkProps) => {
  const { pathname } = useLocation();
  const activeElsewhere = activeFor.some((path) =>
    matchPath({ path, end: false }, pathname)
  );

  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [isActive || activeElsewhere ? styles.active : "", styles["header-link"]].join(" ")
      }
    >
      {children}
    </NavLink>
  );
};
