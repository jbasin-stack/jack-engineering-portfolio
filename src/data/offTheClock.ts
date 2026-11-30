export interface Photo {
  src: string;
  alt: string;
}

export interface Build {
  name: string;
  description: string;
  stack: string;
  link?: string;
}

export const outdoors = {
  text: [
    'I hike and camp whenever I get the chance, and the camera always comes along.',
    'On clear nights it rides the star tracker below for astrophotography.',
  ],
  // Add photos to /public/off-the-clock/ and list them here; the strip only renders when this has entries
  photos: [] as Photo[],
};

export const builds: Build[] = [
  {
    name: 'DIY star tracker',
    description:
      'A barn-door tracker that turns the camera with the sky, so stars stay points during long exposures.',
    stack: 'Arduino, Raspberry Pi',
  },
  {
    name: 'Homelab',
    description: 'A small home server setup running self-hosted services and a local language model.',
    stack: 'Linux, Proxmox',
  },
  {
    name: 'Topology Explorer',
    description:
      'A web app that ranks analog amplifier design moves, bandwidth first, against the constraints you set.',
    stack: 'Web app',
  },
];
