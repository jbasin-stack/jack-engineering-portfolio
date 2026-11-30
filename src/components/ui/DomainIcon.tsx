import type { LayerKey } from '../../lib/layers';

const common = {
  width: 28,
  height: 28,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

/** Circuit-and-fab glyphs for each expertise area. */
export function DomainIcon({ layer }: { layer: LayerKey }) {
  switch (layer) {
    case 'fab':
      // Wafer with its orientation flat and a die grid
      return (
        <svg {...common}>
          <path d="M6.3 18.6A9 9 0 1 1 17.7 18.6Z" />
          <path d="M9 6.5v11M12 4v14.6M15 6.5v11M5.2 9.5h13.6M4.6 12.5h14.8M5.4 15.5h13.2" strokeWidth={0.9} />
        </svg>
      );
    case 'rf':
      // Mast with radiating wavefronts
      return (
        <svg {...common}>
          <circle cx="12" cy="9" r="1.6" />
          <path d="M12 10.6V21M9 21h6" />
          <path d="M8.8 5.8a4.5 4.5 0 0 0 0 6.4M15.2 5.8a4.5 4.5 0 0 1 0 6.4" />
          <path d="M6.3 3.3a8 8 0 0 0 0 11.4M17.7 3.3a8 8 0 0 1 0 11.4" />
        </svg>
      );
    case 'digital':
      // AND gate
      return (
        <svg {...common}>
          <path d="M6 5h5.5a7 7 0 0 1 0 14H6Z" />
          <path d="M2.5 9H6M2.5 15H6M18.5 12h3" />
        </svg>
      );
    case 'mixed':
      // Step waveform meeting a sine
      return (
        <svg {...common}>
          <path d="M2.5 16h3v-4h3V8h3.5" />
          <path d="M12 8c1.5 0 2-4 3.5-4s2 8 3.5 8 2-4 2.5-4" />
        </svg>
      );
    default:
      // Op-amp
      return (
        <svg {...common}>
          <path d="M6 4l14 8-14 8Z" />
          <path d="M2.5 9H6M2.5 15H6M20 12h2" />
          <path d="M8 9h2.2M8 15h2.2M9.1 13.9v2.2" strokeWidth={1.3} />
        </svg>
      );
  }
}
