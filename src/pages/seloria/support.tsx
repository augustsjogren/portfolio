import { site } from '../../content';
import { seloriaEmail, seloriaSupport } from './content';
import { ProsePage } from '../../components/prosePage';

const SupportPage = () => (
  <ProsePage
    title={seloriaSupport.title}
    documentTitle={seloriaSupport.documentTitle}
    description={seloriaSupport.description}
    canonical={`${site.url}/seloria/support`}
  >
    <h2>Contact</h2>
    <p>
      Email <a href={`mailto:${seloriaEmail}`}>{seloriaEmail}</a>. Include your
      iOS version, Seloria version, and server type and version (Navidrome,
      Jellyfin etc.).
    </p>

    <h2>Before you start</h2>
    <p>
      Seloria needs your own Navidrome, Subsonic-compatible or Jellyfin server.
      A built-in demo mode is available from the sign-in screen.
    </p>
  </ProsePage>
);

export default SupportPage;
