// The projects in the hero picker (Reel.astro) and the Past Work carousel (PastWork.astro).
// Images live in public/images/hero/{full,thumb}/<name>.jpg
// Videos live in public/videos/ — keep them muted H.264, about 10 MB or less.

// Placeholder for a screenshot that isn't ready yet: shows a "coming soon" frame
export const TBD = 'tbd';

export type Job = {
  title: string;
  sub?: string; // line under the title in Past Work and the hero
  shots: string[];
  reel?: string; // Vimeo id: the first shot becomes a play button for the reel
  bg?: string; // video that loops behind the whole hero while this job is picked
  pastWorkOnly?: boolean; // left out of the hero picker
  links: { label: string; href: string }[];
};

export const jobs: Job[] = [
  {
    title: 'LikeMikeSports', sub: 'Videographer', bg: '/videos/lms-bg.mp4',
    shots: ['lms-1', 'lms-2', 'lms-3', 'lms-4', 'lms-5', 'lms-6', 'lms-7', 'lms-8'],
    links: [
      { label: 'YouTube', href: 'https://www.youtube.com/@LIKEMIKESports/featured' },
      { label: 'Street Ball Series', href: 'https://youtube.com/playlist?list=PLHTtWI_0R1nbVeWKhpjms46I0g8yQWEQa&si=s3Ppip7m0JzV611o' },
      { label: 'Game Highlights', href: 'https://youtube.com/playlist?list=PLHTtWI_0R1nYWUlOgIBWVoSeMNlqK8eKU&si=7PIvP0_Y3MUZZGMu' },
    ],
  },
  {
    title: 'Designuniversity.tw', sub: 'Videographer — social media, event, online courses', bg: '/videos/du-bg.mp4',
    shots: ['du-1', 'du-6', 'du-3', 'du-4', 'du-5', 'du-2', 'du-7', 'du-8'],
    links: [
      { label: 'Online Courses', href: 'https://teachs.design-uv.com/' },
      { label: 'Instagram', href: 'https://www.instagram.com/designuniversity.tw/' },
    ],
  },
  {
    title: 'Shokudo Underworld', sub: '3D Artist — Miluku Inc', bg: '/videos/game-bg.mp4',
    shots: ['game-1', 'game-2', 'game-3', 'game-5', 'game-6', 'game-4', 'game-e3', 'game-e4'],
    links: [{ label: 'Steam', href: 'https://store.steampowered.com/app/3050530/_/' }],
  },
  {
    title: 'NTU LTTC', sub: 'Videographer — bilingual online course production', pastWorkOnly: true,
    shots: ['lttc-eng1', 'lttc-eng2', 'lttc-jp1', 'lttc-jp2'],
    links: [{ label: 'Website', href: 'https://www.lttc.ntu.edu.tw/' }],
  },
];
