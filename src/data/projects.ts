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
    id: 'optical-transceiver-capstone',
    title: 'Optical Transceiver Tapeout',
    brief:
      'Capstone: leading the CML buffer and transmitter block of a SerDes-based optical transceiver that our team will tape out and test.',
    summary:
      'UW ECE Integrated Systems capstone, running through winter and spring quarters of 2027. A four-person team is designing the electronic side of an optical transceiver built around a SerDes link, then taping it out and validating the silicon. I lead the transmitter block, including its current-mode logic (CML) buffer.',
    thumbnail: '/projects/cml-buffer.svg',
    images: [],
    domain: 'Analog',
    techStack: ['Cadence Virtuoso', 'Spectre', 'SerDes', 'CML', 'Tapeout'],
    links: [],
    featured: true,
    status: 'In progress, winter and spring 2027',
  },
  {
    id: 'anc-interference-cancellation',
    title: 'Real-Time Adaptive Audio Interference Cancellation',
    brief:
      'Closed-loop system that hunts down an interference tone and retunes an analog notch filter onto it.',
    summary:
      'UW ECE Departmental Honors project (advised by Prof. H. Naghavi). A laptop plays music contaminated by a single interference tone; a Tektronix TDS2004B captures the waveform and computes its FFT; a Python detector windows the spectrum, finds the peak within 2-20 kHz, and requires it to persist across five consecutive frames before acting. The confirmed frequency is sent over serial to an Arduino Nano, which inverts f₀ = 1/(2πRC) to solve for the tap code D and drives an MCP4251 dual digital potentiometer over SPI. Those two wipers are the integrator resistors of a Tow–Thomas biquad built from four OP484 op-amps on ±5 V rails, so the notch center slides onto the interferer while the 10 kΩ feedback resistor and 10 nF capacitors hold bandwidth fixed at 1.59 kHz. Measured attenuation was −10 to −30 dB with Q ranging from 1.26 at 2 kHz to 12.6 at 20 kHz. With only 256 taps on the digipot, the notch can land up to ~1 kHz off target, and the interactive explainer shows that quantization limit.',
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
    id: 'patch-antenna-array',
    title: '4×1 Microstrip Patch Antenna Array',
    brief:
      'A 5.8 GHz array on FR-4, simulated, fabricated, and measured, then extended with stacked parasitic patches.',
    summary:
      'UW EE 464 project. Four 5.8 GHz patches on a 1.6 mm FR-4 board are fed by a corporate network whose two quarter-wave transformers match every element to a single 50 Ω SMA port. The array was simulated in Ansys HFSS, laid out in Altium Designer, fabricated, and measured, exceeding every specification with 632 MHz of measured bandwidth and 9.18 dBi peak gain. A second version stacks a parasitic patch above each element, which doubled the measured bandwidth to 1.3 GHz and raised simulated peak gain to 11.1 dBi while keeping the array’s radiation pattern.',
    thumbnail: '/projects/patch-antenna.webp',
    images: [
      '/projects/patch-antenna-layout.webp',
      '/projects/patch-antenna-s11.webp',
      '/projects/patch-antenna-pattern.webp',
    ],
    domain: 'RF',
    techStack: ['Ansys HFSS', 'Altium Designer', 'FR-4', 'Corporate feed', 'VNA measurement'],
    links: [
      {
        label: 'Paper (PDF)',
        url: '/papers/A 4×1 Microstrip Patch Antenna Array.pdf',
      },
    ],
    featured: false,
  },
  {
    id: 'cmos-5t-ota',
    title: 'CMOS 5T Operational Transconductance Amplifier',
    brief: 'A five-transistor OTA sized and optimized in Cadence Virtuoso for 1.40 GHz GBW.',
    summary:
      'A five-transistor OTA in gpdk045: a differential pair, a current-mirror load, and a tail current source. The amplifier was sized, simulated, and optimized in Cadence Virtuoso using sensitivity analysis and transistor-level optimization, reaching 22.2 dB of gain, 1.40 GHz gain-bandwidth, and 108 MHz bandwidth while meeting the stability requirements.',
    thumbnail: '/projects/cmos-5t-ota.svg',
    images: [],
    domain: 'Analog',
    techStack: ['Cadence Virtuoso', 'Spectre', 'gpdk045', 'Sensitivity analysis'],
    links: [],
    featured: false,
  },
  {
    id: 'pipelined-cpu',
    title: 'Pipelined CPU',
    brief: 'A 5-stage pipelined LEGv8 CPU with forwarding, 2.7× faster than the non-pipelined design.',
    summary:
      'A 5-stage pipelined CPU built in SystemVerilog on ARM’s LEGv8 instruction set. Forwarding hardware resolves data hazards and improved CPI by 70%, and benchmark programs in LEGv8 assembly, simulated in ModelSim, confirmed a 2.7× speedup over the non-pipelined implementation.',
    thumbnail: '/projects/pipelined-cpu.svg',
    images: [],
    domain: 'Digital',
    techStack: ['SystemVerilog', 'LEGv8 Assembly', 'ModelSim'],
    links: [],
    featured: false,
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
