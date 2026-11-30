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
    'I hike and camp whenever I can get out of Seattle or Boise.',
    'I shoot on a Canon R6 II, and on clear nights it rides the star tracker below for astrophotography.',
  ],
  // Add photos to /public/off-the-clock/ and list them here; the strip only renders when this has entries
  photos: [] as Photo[],
};

export const builds: Build[] = [
  {
    name: 'Astra V2.1 star tracker',
    description:
      'A barn-door tracker that turns the camera with the sky, so stars stay points during long exposures.',
    stack: 'Arduino, Raspberry Pi 4B',
  },
  {
    name: 'Homelab',
    description:
      'A Dell OptiPlex running Proxmox and an Orange Pi 5 Plus running Home Assistant, Pi-hole, n8n, Frigate, and a local LLM.',
    stack: 'Proxmox, Home Assistant, Linux',
  },
  {
    name: 'Piedmont topographic print',
    description: 'A 3D-printed terrain map of Piedmont, California, prepared in Bambu Studio.',
    stack: 'Bambu Lab X2D',
  },
  {
    name: 'Topology Explorer',
    description:
      'A web app that ranks analog amplifier design moves, bandwidth first, against the constraints you set.',
    stack: 'Web app',
  },
];
