import { Link } from 'react-router-dom';
import { projects, site } from '../content';
import { Heading } from '../components/heading';
import { PageMeta } from '../components/pageMeta';
import { PageFooter } from '../components/pageFooter';
import styles from './page.module.css';

const ProjectsPage = () => {
  return (
    <div className={styles.page}>
      <title>{projects.pageTitle}</title>
      <PageMeta
        description={projects.description}
        canonical={`${site.url}/projects`}
      />

      <p className={styles['page-label']}>{projects.title}</p>
      <h1 className={styles['page-title']}>
        <Heading parts={projects.heading} />
      </h1>
      <p className={styles['page-lede']}>{projects.lede}</p>

      <ul className={styles.projects}>
        {projects.items.map((project) => (
          <li key={project.name}>
            <div className={styles['project-card']}>
              <span className={styles['project-kind']}>{project.kind}</span>
              <h2>{project.name}</h2>
              <p className={styles['project-desc']}>{project.description}</p>
              <div className={styles['project-actions']}>
                {project.external ? (
                  <a
                    className={styles['project-cta']}
                    aria-label={`${project.cta}: ${project.name}`}
                    href={project.href}
                    target='_blank'
                    rel='noreferrer'
                  >
                    {project.cta} →
                  </a>
                ) : (
                  <Link
                    className={styles['project-cta']}
                    aria-label={`${project.cta}: ${project.name}`}
                    to={project.href}
                  >
                    {project.cta} →
                  </Link>
                )}
                {project.store && (
                  <a
                    className={styles['project-store']}
                    href={project.store.href}
                    target='_blank'
                    rel='noreferrer'
                  >
                    {project.store.label}
                  </a>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>

      <PageFooter />
    </div>
  );
};

export default ProjectsPage;
