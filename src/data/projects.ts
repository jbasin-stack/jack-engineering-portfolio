import type { Project } from '../types/data';

export const projects: Project[] = [
  {
    id: 'bandgap-reference',
    title: 'Curvature-Compensated Bandgap Reference',
    brief:
      'A TSMC 180 nm bandgap that holds 0.94 ppm/K from −40 to 120 °C after layout, at 41 µW.',
    summary:
      'UW EE 473/538 project. A plain bandgap cancels only the slope of V_EB, so the leftover T·lnT curvature bowed the uncompensated prototype by 1.31 mV across −40 to 120 °C. Following Leung, Mok and Leung (JSSC 2003), the design adds one small P+ diffusion resistor (rpplus) whose positive TC, set against the negative-TC poly resistors, adds a T² term that cancels the quadratic part of that bow without an extra branch or current. A gpdk180 comparison of four topologies picked a 24:1 PNP ratio, which kept the curvature result while cutting noise 17% and op-amp error gain 35%. The TSMC layout surrounds the single Q2 with the 24 Q1 units in a 5×5 common-centroid grid, interleaves the resistor units with dummies, and splits the mirror as M01 M02 M02 M01. Extraction added wire resistance in the resistor string and pushed drift from 0.146 to 1.42 mV; lengthening a dedicated trim unit (R2T) from 3.96 to 4.40 µm brought it back to 0.187 mV. Final post-layout numbers: 1.238 V output, 0.94 ppm/K, 41.35 µW, 98 µVrms noise, start-up in 4.3 µs, and a 196.9 dB figure of merit. The op-amp is an ideal model (gain 10⁴), and BJT and resistor corners were not available in the kit, so a real op-amp and Monte Carlo are the next steps.',
    thumbnail: '/projects/bandgap-reference.webp',
    images: ['/projects/bandgap-reference-vref.webp'],
    domain: 'Analog',
    techStack: [
      'Cadence Virtuoso',
      'Spectre',
      'Calibre DRC/LVS/PEX',
      'TSMC 180 nm',
      'Common-centroid layout',
    ],
    links: [],
    featured: true,
  },
  {
    id: 'anc-interference-cancellation',
    title: 'Real-Time Adaptive Audio Interference Cancellation',
    brief:
      'Closed-loop system that hunts down an interference tone and retunes an analog notch filter onto it.',
    summary:
      'UW ECE Departmental Honors project (advised by Prof. H. Naghavi). A laptop plays music contaminated by a single interference tone; a Tektronix TDS2004B captures the waveform and computes its FFT; a Python detector windows the spectrum, finds the peak within 2-20 kHz, and requires it to persist across five consecutive frames before acting. The confirmed frequency is sent over serial to an Arduino Nano, which inverts f₀ = 1/(2πRC) to solve for the tap code D and drives an MCP4251 dual digital potentiometer over SPI. Those two wipers are the integrator resistors of a Tow–Thomas biquad built from four OP484 op-amps on ±5 V rails, so the notch center slides onto the interferer while the 10 kΩ feedback resistor and 10 nF capacitors hold bandwidth fixed at 1.59 kHz. Measured attenuation was −10 to −30 dB with Q ranging from 1.26 at 2 kHz to 12.6 at 20 kHz. Because the digipot only offers 256 taps, the notch sometimes lands up to ~1 kHz off target — a quantization limit the accompanying interactive explainer reproduces rather than hides.',
    thumbnail: '/projects/anc-interference-cancellation.jpg',
    images: [
      '/projects/anc-interference-cancellation-spectrum.jpg',
      '/projects/anc-interference-cancellation-diagram.jpg',
      '/projects/anc-interference-cancellation-schematic.jpg',
    ],
    domain: 'Mixed-Signal',
    techStack: [
      'Tow–Thomas biquad',
      'OP484',
      'MCP4251 digipot',
      'Arduino Nano',
      'Python FFT',
      'Tektronix TDS2004B',
    ],
    links: [
      {
        label: 'Interactive Explainer',
        url: 'https://anc-visual.vercel.app',
      },
      {
        label: 'Paper (PDF)',
        url: '/papers/active-notch-filter.pdf',
      },
    ],
    featured: true,
  },
  {
    id: 'schottky-diode-fabrication',
    title: 'Schottky Diode Fabrication',
    brief: 'Semiconductor device fabrication from wafer to characterization',
    summary:
      'Fabricated Schottky diodes on 100 mm silicon wafers at the Washington Nanofabrication Facility through a full DELM (Deposition, Etch, Lithography, Metrology) flow: PECVD oxide, contact photolithography, ICP oxide etch, and Al/Cr evaporation with lift-off. Patterned features from 5 to 100 µm, tracked sheet resistance, oxide thickness, and etch depth at each step, and characterized the finished devices with I-V and capacitance measurements on a probe station.',
    thumbnail: '/projects/schottky-diode-fabrication.jpg',
    images: [
      '/projects/schottky-diode-fabrication-diodeproject-processflow-1-page-0001.jpg',
      '/projects/schottky-diode-fabrication-diodeproject-processflow-1-page-0002.jpg',
    ],
    domain: 'Semiconductor Fabrication',
    techStack: [
      'Photolithography',
      'Thin-film Deposition',
      '4-Point Probe',
      'Profilometry',
      'PECVD',
      'ICP Etch',
    ],
    links: [],
    featured: false,
  },
];
