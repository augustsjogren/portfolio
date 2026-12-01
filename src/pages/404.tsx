import { Link } from 'react-router-dom';
import { notFound } from '../content';
import { Heading } from '../components/heading';
import { PageMeta } from '../components/pageMeta';
import styles from './page.module.css';

const NotFoundPage = () => (
  <div className={styles.page}>
    <title>{notFound.pageTitle}</title>
    <PageMeta description={notFound.description} />

    <p className={styles['page-label']}>{notFound.label}</p>
    <h1 className={styles['page-title']}>
      <Heading parts={notFound.heading} />
    </h1>
    <p className={styles['page-lede']}>
      {notFound.message}
      <Link to="/">{notFound.linkLabel}</Link>
      {notFound.messageEnd}
    </p>
  </div>
);

export default NotFoundPage;
