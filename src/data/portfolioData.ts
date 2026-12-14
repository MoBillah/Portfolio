export type ProjectCategory =
  | 'All Work'
  | 'Renewable Energy'
  | 'Embedded & Biomedical'
  | 'Signal Processing';

export interface MetricStat {
  label: string;
  value: string;
  context: string;
}

export interface ArchitectureNode {
  stage: string;
  title: string;
  detail: string;
}

export interface ProjectOutcome {
  metric: string;
  label: string;
  context: string;
}

export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All Work'>;
  year: string;
  role: string;
  duration: string;
  diagramType: 'solar' | 'health' | 'dsp';
  previewAlt: string;
  stack: string[];
  summary: string;
  problem: string;
  architectureSummary: string;
  architectureFlow: ArchitectureNode[];
  tradeoffs: {
    decision: string;
    rationale: string;
  }[];
  outcomes: ProjectOutcome[];
  resumeBullets: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface AcademicQualification {
  id: string;
  program: string;
  institute: string;
  details: string;
  result: string;
  passingYear: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PORTFOLIO_PROFILE = {
  name: 'S. M. Mohtasim Billah',
  shortName: 'S. M. Mohtasim Billah',
  role: 'Electrical & Electronic Engineering Undergraduate',
  location: 'Dreamland Residential Area, Bayezid Bostami, Chittagong',
  shortLocation: 'Chattogram, Bangladesh',
  availability: 'B.Sc. in EEE (2026) · Seeking Engineering & Industry Roles',
  email: 'smtasim18@gmail.com',
  phone: '+8801866338077',
  linkedinUrl: 'https://www.linkedin.com/in/mohtasim-billah-831002225',
  resumePdfUrl: '/assets/aistudio/Mohtasim_Billah_RESUME__413286b8.pdf',
  portraitImage: '/assets/aistudio/Billah_CV_1c8f21ec.png',
  portraitAlt: 'Formal studio portrait of S. M. Mohtasim Billah in a dark navy suit and white shirt',
  heroKicker: 'Electrical & Electronic Engineer',
  heroHeadline:
    'Designing practical embedded systems, renewable energy controls, and signal processing solutions.',
  heroLead:
    'Electrical & Electronic Engineering graduate with hands on experience in biomedical equipment maintenance, Arduino based embedded systems, and MATLAB signal processing. Equipped with strong technical knowledge in power electronics, control systems, and renewable energy, seeking an entry level engineering position to deliver practical, reliable solutions.',
  resumeObjective:
    'Electrical & Electronic Engineering graduate with hands on experience in biomedical equipment maintenance, Arduino based embedded systems, and MATLAB signal processing. Equipped with strong technical knowledge in power electronics, control systems, and renewable energy, seeking an entry level engineering position to deliver practical, reliable solutions.',
  personalQualities: [
    'Positive attitude and willingness to learn',
    'Ability to work sincerely under guidance',
    'Highly dedicated and hardworking',
    'Strong sense of responsibility and integrity',
  ],
};

export const HERO_METRICS: MetricStat[] = [
  {
    label: 'B.Sc. in EEE (IUB)',
    value: '3.08',
    context: 'CGPA out of 4.00 · Class of 2026',
  },
  {
    label: 'HSC & SSC Science',
    value: '5.00',
    context: 'GPA out of 5.00 · Chattogram Board',
  },
  {
    label: 'Hospital Internship',
    value: '3 mos',
    context: 'Evercare Hospital Chattagram (Oct–Dec 2026)',
  },
  {
    label: 'Core Lab Projects',
    value: '3',
    context: 'Solar Energy, Biomedical IoT & MATLAB DSP',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All Work',
  'Renewable Energy',
  'Embedded & Biomedical',
  'Signal Processing',
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'smart-solar-dehydrator',
    index: '01',
    title: 'Smart Solar Dehydrator',
    subtitle:
      'Solar-powered food drying system integrating thermal energy capture, environmental sensors, and automated airflow control',
    category: 'Renewable Energy',
    year: '2026',
    role: 'Engineering Project Lead',
    duration: 'Academic Capstone Design',
    diagramType: 'solar',
    previewAlt:
      'Engineering block diagram showing solar collector, drying chamber sensors, and automated airflow control loop',
    stack: ['Solar Energy', 'Environmental Sensors', 'Automated Airflow', 'Thermal Analysis'],
    summary:
      'Designed a solar-powered food drying system integrating solar energy, sensors, and automated airflow control, analyzing moisture removal, drying efficiency, and thermal performance through experimental data.',
    problem:
      'Conventional open-air drying suffers from inconsistent thermal exposure and dust contamination, while uncontrolled enclosed solar dryers overheat or trap humidity, lowering preservation quality.',
    architectureSummary:
      'Coupled a solar thermal collector with chamber temperature and humidity sensors driving an automated airflow control loop to balance internal heat retention and moisture exhaust.',
    architectureFlow: [
      {
        stage: '01. Solar Capture',
        title: 'Solar Thermal Collector',
        detail:
          'Converts incident solar radiation into heated intake airflow directed into the insulated drying chamber.',
      },
      {
        stage: '02. Sensor Feedback',
        title: 'Thermal & Humidity Monitoring',
        detail:
          'Continuously samples chamber temperature and moisture levels to track real-time drying progression.',
      },
      {
        stage: '03. Airflow Control',
        title: 'Automated Exhaust Actuation',
        detail:
          'Regulates fan airflow dynamically based on sensor thresholds to optimize moisture removal and thermal stability.',
      },
    ],
    tradeoffs: [
      {
        decision: 'Sensor-Guided Automated Airflow over Passive Natural Convection',
        rationale:
          'Active regulation prevents moisture saturation inside the chamber during peak evaporation without wasting collected thermal energy.',
      },
      {
        decision: 'Experimental Mass-Loss & Thermal Logging',
        rationale:
          'Evaluating empirical drying efficiency curves across time intervals validated energy transfer performance under real sunlight variations.',
      },
    ],
    outcomes: [
      {
        metric: 'Closed-Loop',
        label: 'Airflow Regulation',
        context: 'Driven by live chamber sensor feedback',
      },
      {
        metric: 'Empirical',
        label: 'Thermal & Moisture Curves',
        context: 'Measured drying efficiency across experimental trials',
      },
      {
        metric: 'Solar-First',
        label: 'Off-Grid Operation',
        context: 'Sustainable energy integration for agricultural drying',
      },
    ],
    resumeBullets: [
      'Designed a solar-powered food drying system integrating solar energy, sensors, and automated airflow control.',
      'Analyzed moisture removal, drying efficiency, and thermal performance through experimental data.',
    ],
  },
  {
    id: 'smart-health-monitoring',
    index: '02',
    title: 'Smart Health Monitoring System',
    subtitle:
      'Arduino-based biomedical monitoring prototype for real-time heart rate (BPM) and blood oxygen saturation (SpO₂)',
    category: 'Embedded & Biomedical',
    year: '2025',
    role: 'Embedded Systems Developer',
    duration: 'Engineering Prototype',
    diagramType: 'health',
    previewAlt:
      'Biomedical sensor block diagram connecting HC-SR04 proximity trigger and MAX30102 optical pulse oximeter to Arduino',
    stack: ['Arduino Programming', 'C Programming', 'MAX30102', 'HC-SR04'],
    summary:
      'Developed an Arduino-based system for real-time heart rate and SpO₂ monitoring using MAX30102 and HC-SR04 sensors, implementing automatic finger detection and sensor-based measurement control.',
    problem:
      'Low-cost pulse oximetry prototypes often display noisy or false baseline readings when no finger is positioned properly over the optical photoplethysmography (PPG) emitter.',
    architectureSummary:
      'Paired the MAX30102 optical oximeter with an HC-SR04 ultrasonic sensor to verify physical proximity and trigger reliable measurement cycles on the Arduino microcontroller.',
    architectureFlow: [
      {
        stage: '01. Presence Gate',
        title: 'HC-SR04 Automatic Finger Detection',
        detail:
          'Detects finger placement proximity before initiating optical sampling to prevent idle noise.',
      },
      {
        stage: '02. Optical Acquisition',
        title: 'MAX30102 PPG Sensing',
        detail:
          'Captures red and infrared light absorption waveforms over I²C for heart rate and SpO₂ calculation.',
      },
      {
        stage: '03. Signal Processing',
        title: 'Arduino Measurement Control',
        detail:
          'Filters signal peaks in C/Arduino firmware and outputs stable real-time BPM and SpO₂ values.',
      },
    ],
    tradeoffs: [
      {
        decision: 'Dual-Sensor Presence Verification (HC-SR04 + MAX30102)',
        rationale:
          'Adding explicit proximity gating eliminated spurious idle readings and improved repeatable measurement control.',
      },
      {
        decision: 'On-Board Microcontroller Filtering',
        rationale:
          'Processing signal thresholds directly on the Arduino kept latency low and enabled standalone operation without external PC software.',
      },
    ],
    outcomes: [
      {
        metric: 'Real-Time',
        label: 'Heart Rate & SpO₂',
        context: 'Continuous optical pulse oximetry readout',
      },
      {
        metric: 'Auto-Trigger',
        label: 'Finger Detection',
        context: 'Sensor-gated acquisition prevents false readings',
      },
      {
        metric: 'I²C + GPIO',
        label: 'Dual-Sensor Bus',
        context: 'Reliable integration of MAX30102 and HC-SR04',
      },
    ],
    resumeBullets: [
      'Developed an Arduino-based system for real-time heart rate and SpO2 monitoring using MAX30102 and HC-SR04 sensors.',
      'Implemented automatic finger detection and sensor-based measurement control to improve reliability.',
    ],
  },
  {
    id: 'dsp-matlab-analysis',
    index: '03',
    title: 'Digital Signal Processing Using MATLAB',
    subtitle:
      'Discrete-time signal synthesis, spectral transforms, and Linear Time-Invariant (LTI) system characterization',
    category: 'Signal Processing',
    year: '2025',
    role: 'DSP Simulation & Analysis',
    duration: 'Laboratory & Simulation Study',
    diagramType: 'dsp',
    previewAlt:
      'Discrete-time impulse sequence and frequency-domain magnitude spectrum diagram modeled in MATLAB',
    stack: ['MATLAB', 'DFT & DTFT', 'Z-Transform', 'LTI Systems'],
    summary:
      'Implemented DFT, DTFT, Z-transform, and LTI system analysis using MATLAB, generating and analyzing discrete-time signals across both time and frequency domains.',
    problem:
      'Understanding filter stability, aliasing boundaries, and spectral leakage requires bridging closed-form Z-domain equations with concrete discrete-time and frequency visualizations.',
    architectureSummary:
      'Built structured MATLAB scripts to synthesize composite discrete-time waveforms, compute analytical and numerical transforms, and inspect pole-zero and magnitude/phase responses.',
    architectureFlow: [
      {
        stage: '01. Synthesis',
        title: 'Discrete-Time Signal Generation',
        detail:
          'Generates sampled sinusoids, impulses, and test sequences x[n] across controlled sampling rates.',
      },
      {
        stage: '02. Transform Domain',
        title: 'DFT, DTFT & Z-Transform',
        detail:
          'Maps time-domain sequences into frequency spectra and complex Z-plane pole-zero representations.',
      },
      {
        stage: '03. System Analysis',
        title: 'LTI Response Verification',
        detail:
          'Evaluates convolution, stability regions, and frequency selectivity across LTI filter models.',
      },
    ],
    tradeoffs: [
      {
        decision: 'Parallel Time-Domain & Frequency-Domain Plotting',
        rationale:
          'Inspecting x[n] alongside DTFT/DFT magnitude spectra made spectral resolution and windowing effects immediately clear.',
      },
      {
        decision: 'Modular LTI Evaluation Scripts',
        rationale:
          'Separating signal synthesis from Z-transform stability checks allowed rapid parameter sweeps across different filter coefficients.',
      },
    ],
    outcomes: [
      {
        metric: '4 Methods',
        label: 'Spectral & System Tools',
        context: 'DFT, DTFT, Z-Transform, and LTI analysis',
      },
      {
        metric: 'Dual-Domain',
        label: 'Time & Frequency Plots',
        context: 'Verified discrete-time signal behavior in MATLAB',
      },
      {
        metric: 'Pole-Zero',
        label: 'Stability Verification',
        context: 'Analyzed LTI system transfer characteristics',
      },
    ],
    resumeBullets: [
      'Implemented DFT, DTFT, Z-transform, and LTI system analysis using MATLAB.',
      'Generated and analyzed discrete-time signals in both time and frequency domains.',
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-evercare',
    company: 'Evercare Hospital Chattagram',
    role: 'Biomedical Equipment Intern',
    period: 'October 2026 – December 2026',
    location: 'Chattagram, Bangladesh',
    summary:
      'Completed a hands-on clinical engineering internship at Evercare Hospital Chattagram, supporting medical equipment operation, troubleshooting, and routine maintenance across active hospital departments. Gained practical exposure to device calibration, systematic fault identification, and preventive maintenance protocols to help ensure clinical reliability and equipment readiness.',
    highlights: [
      'Observed medical equipment operation, maintenance, and troubleshooting across active hospital departments.',
      'Gained practical exposure to calibration, fault identification, and preventive maintenance procedures for clinical devices.',
    ],
    technologies: [
      'Medical Equipment Diagnostics',
      'Calibration',
      'Fault Identification',
      'Preventive Maintenance',
    ],
  },
];

export const ACADEMIC_QUALIFICATIONS: AcademicQualification[] = [
  {
    id: 'acad-bsc',
    program: 'Bachelor of Science (B.Sc.) in Engineering',
    institute: 'Independent University Bangladesh (IUB)',
    details: 'Electrical and Electronic Engineering (EEE)',
    result: 'CGPA 3.08 / 4.00',
    passingYear: '2026',
  },
  {
    id: 'acad-hsc',
    program: 'Higher Secondary Certificate (H.S.C)',
    institute: 'Ispahani Public School and College',
    details: 'Science Group · Chattogram Board',
    result: 'GPA 5.00 / 5.00',
    passingYear: '2020',
  },
  {
    id: 'acad-ssc',
    program: 'Secondary School Certificate (S.S.C)',
    institute: 'Chittagong Govt. High School',
    details: 'Science Group · Chattogram Board',
    result: 'GPA 5.00 / 5.00',
    passingYear: '2018',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming',
    items: ['MATLAB', 'Simulink', 'Arduino Programming', 'C Programming', 'Python'],
  },
  {
    category: 'Software',
    items: ['MATLAB', 'Simulink', 'Proteus', 'Multisim', 'PSIM', 'AutoCAD', 'Microsoft Office'],
  },
  {
    category: 'Electrical Engineering',
    items: ['Circuit Analysis', 'Digital Electronics'],
  },
  {
    category: 'Personal Qualities',
    items: PORTFOLIO_PROFILE.personalQualities,
  },
];
