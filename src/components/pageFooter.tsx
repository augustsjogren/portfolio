import { site } from '../content';
import styles from '../pages/page.module.css';

export const PageFooter = () => (
  <footer className={styles['page-footer']}>
    <div className={styles['page-footer-content']}>
      <span>© {site.name}</span>
      <span>{site.location}</span>
    </div>
  </footer>
);
