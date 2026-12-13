import { site } from '../../content';
import { seloriaEmail, seloriaPrivacy } from './content';
import { ProsePage } from '../../components/prosePage';

const PrivacyPage = () => (
  <ProsePage
    title={seloriaPrivacy.title}
    documentTitle={seloriaPrivacy.documentTitle}
    description={seloriaPrivacy.description}
    canonical={`${site.url}/seloria/privacy`}
    updated='2026-12-13'
  >
    <p>
      Seloria is a music player for your own Navidrome, Subsonic-compatible or
      Jellyfin server. It does not send your personal data to the developer, and
      it has no tracking or analytics.
    </p>

    <h2>What stays on your device</h2>
    <ul>
      <li>Your server address and username (app settings).</li>
      <li>
        Your server password, in the iOS Keychain. For Jellyfin, the access
        token is held in memory only.
      </li>
      <li>Cached artwork, library data and lyrics.</li>
      <li>Albums you download for offline listening.</li>
      <li>
        Diagnostic reports (crash and performance data) written by Apple&rsquo;s
        MetricKit, kept in the app&rsquo;s private storage and never uploaded by
        Seloria. You can turn this off under Settings &rarr; Library &amp;
        Storage (&ldquo;Save Diagnostics on Device&rdquo;, on by default).
      </li>
      <li>
        A technical activity log: app events such as playback starts and network
        request timings and errors, kept in the app&rsquo;s private storage as
        one file per day, for 7 days and at most 20 MB. It contains no
        passwords, tokens, full server addresses (the server address is stored
        only as a hash), search terms, or song, album or artist names. It does
        include the app version, iOS version, device model and a random
        per-launch session ID. It never leaves your device unless you choose
        Settings &rarr; About Seloria &rarr; Export Logs and share the file
        yourself.
      </li>
    </ul>
    <p>
      Signing out removes the stored password and asks whether to keep or remove
      your downloads.
    </p>

    <h2>What leaves your device</h2>
    <p>
      <strong>To your server.</strong> Seloria connects to the server you enter.
      Everything below goes only to that server, which you control:
    </p>
    <ul>
      <li>
        Navidrome and Subsonic: your username and a salted token derived from
        your password with each request. The password itself is not sent.
      </li>
      <li>
        Jellyfin: your password is sent once, at sign-in, to get an access
        token. Later requests carry that token, plus a random device ID
        generated when you install the app and the app name and version.
      </li>
      <li>
        Playback reports (scrobbles and play counts), favorites and ratings, and
        your current play queue, saved so playback can resume.
      </li>
    </ul>
    <p>
      If you enter an <code>http://</code> address, traffic to your server is
      not encrypted. Use <code>https://</code> when you can.
    </p>

    <h2>Online lyrics (LRCLIB)</h2>
    <p>
      Online lyrics are on by default. When your server has no lyrics for a
      song, Seloria asks <a href='https://lrclib.net'>LRCLIB</a> (lrclib.net)
      for them. The request contains the song&rsquo;s title, artist, album and
      duration, and a User-Agent of &ldquo;Seloria v&lt;version&gt;
      (https://imaugust.com/seloria)&rdquo;. No account, username or server
      information is sent. LRCLIB handles that request under its own terms. This
      is why the App Store privacy label lists usage data that is not linked to
      you.
    </p>
    <p>
      To turn this off, go to Settings &rarr; Online Services &rarr;
      &ldquo;Online Lyrics (LRCLIB)&rdquo;.
    </p>

    <h2>Tracking and third parties</h2>
    <p>No tracking, no analytics, no advertising, no third-party SDKs.</p>

    <h2>Apple</h2>
    <p>
      Seloria shows now-playing info (title, artist, artwork) to iOS for the
      Lock Screen and Control Center. It stays on your device.
    </p>
    <p>
      If you share app analytics with developers in iOS Settings &rarr; Privacy
      &amp; Security &rarr; Analytics &amp; Improvements, Apple may provide
      aggregated crash and usage reports to the developer through App Store
      Connect. This is controlled by Apple and your device settings, not by
      Seloria.
    </p>

    <h2>Children</h2>
    <p>
      Seloria is not directed at children and does not knowingly collect data
      from anyone.
    </p>

    <h2>Changes</h2>
    <p>Updates to this policy will be posted on this page.</p>

    <h2>Contact</h2>
    <p>
      <a href={`mailto:${seloriaEmail}`}>{seloriaEmail}</a>
    </p>
  </ProsePage>
);

export default PrivacyPage;
