/**
 * Copy for the /seloria showcase page. Kept apart from content.ts so the
 * sibling Seloria pages can evolve without merge conflicts.
 */
import { site } from './content.ts';

/**
 * Where to get the app. When `url` is set the page renders a download
 * button; when null it falls back to showing `note`.
 */
export const seloriaDownload: {
  url: string | null;
  label: string;
  note: string;
} = {
  url: site.seloriaAppStore,
  label: 'Download on the App Store',
  note: 'Available on the App Store.',
};

export const seloria = {
  name: 'Seloria',
  path: '/seloria',
  canonical: `${site.url}/seloria`,
  label: 'Project',
  pageTitle: 'Seloria – album-first iOS music player for Navidrome, Subsonic and Jellyfin',
  description:
    'Seloria is a native iOS music player for your own Navidrome, Subsonic-compatible or Jellyfin server, built for listening to full records, album by album. No playlists, no tracking, no third-party SDKs.',
  tagline: 'Your music, album by album.',
  pitch:
    'A native iOS player for your own Navidrome, Subsonic-compatible or Jellyfin server. Built for full records, played front to back.',
  featuresLabel: 'Highlights',
  features: [
    {
      title: 'Full records, front to back',
      body: 'Pick an album and play it through in the order the artist intended. No playlists and no radio, by design.',
    },
    {
      title: 'Browse your shelves',
      body: 'Home shelves for Recently Played, Pull a Record, New Additions and Most Played, plus Flow, a flip-through cover carousel.',
    },
    {
      title: 'Streams from your own server',
      body: 'Point Seloria at your Navidrome, Subsonic-compatible or Jellyfin server and play your library.',
    },
    {
      title: 'Offline downloads',
      body: 'Download whole albums to listen without a connection. Artwork and your library are cached on the device.',
    },
    {
      title: 'Demo mode',
      body: 'Try the app from the sign-in screen without a server of your own.',
    },
    {
      title: 'Private by design',
      body: 'No tracking, no analytics, no third-party SDKs. Your password is stored in the iOS Keychain.',
    },
  ],
  screenshotsLabel: 'Screenshots',
  screenshotsPlaceholder: 'Screenshots coming soon.',
  linksLabel: 'More',
  links: [
    { label: 'Privacy', to: '/seloria/privacy' },
    { label: 'Support', to: '/seloria/support' },
  ],
};
