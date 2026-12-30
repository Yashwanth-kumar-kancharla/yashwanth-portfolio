export const profile = {
  firstName: 'YASHWANTH',
  lastName: 'KUMAR',
  fullName: 'Yashwanth Kumar',
  initials: 'YK',
  greeting: "HELLO, I'M YASHWANTH.",
  roles: ['Developer', 'IoT Enthusiast'],
  tagline: 'Building ideas into reality.',
  degree: 'B.Tech Information Technology',
  location: 'India',
  availability: 'OPEN FOR INTERNSHIPS & COLLABORATIONS',
  email: 'yk646090@gmail.com',
  github: 'https://github.com/Yashwanth-kumar-kancharla',
  linkedin: 'https://www.linkedin.com/in/yashwanth-kumar-kancharla-598994239/',
  resumeUrl: '/Kancharla_Yashwanth_Kumar_Resume.pdf',
  portrait: '/images/portrait.jpg',
};

export const navLinks = [
  { id: 'about', label: 'About', index: '01' },
  { id: 'skills', label: 'Skills', index: '02' },
  { id: 'projects', label: 'Projects', index: '03' },
  { id: 'education', label: 'Journey', index: '04' },
  { id: 'achievements', label: 'Achievements', index: '05' },
  { id: 'contact', label: 'Contact', index: '06' },
];

export const aboutContent = {
  eyebrow: '01 / IDENTITY',
  headline: 'Engineering software that feels alive, paired with hardware that senses the physical world.',
  paragraphs: [
    "I'm a BTech Information Technology student obsessed with the intersection of crisp web engineering, connected IoT systems, and applied machine learning. I enjoy taking ideas from a rough sketch on paper to a working, tactile prototype.",
    'My career goal is to work as a full-stack and embedded systems engineer building resilient products that matter—whether that means crafting fluid interfaces in React and GSAP or wiring sensor arrays for real-time safety monitoring.',
    'My approach to technology is pragmatic and curious: understand the fundamentals deeply, prototype fast, measure honestly, and refine the interaction until every detail feels effortless.',
  ],
  specs: [
    { label: 'DEGREE', value: 'B.Tech IT' },
    { label: 'FOCUS', value: 'Full-Stack · IoT · ML' },
    { label: 'LOCATION', value: 'India (IST)' },
    { label: 'MINDSET', value: 'Build · Measure · Refine' },
  ],
};

export const skillCategories = [
  {
    id: 'programming',
    code: 'CAT // 01',
    title: 'Programming',
    accent: 'lime',
    summary: 'Core languages for algorithms, backend logic, data querying, and rapid prototyping.',
    items: [
      { name: 'Python', tag: 'ML · Scripting · Automation', levelLabel: 'Core' },
      { name: 'Java', tag: 'OOP · Data Structures', levelLabel: 'Strong' },
      { name: 'JavaScript', tag: 'ES6+ · Async · DOM', levelLabel: 'Core' },
      { name: 'SQL', tag: 'Schemas · Queries · Joins', levelLabel: 'Working' },
    ],
  },
  {
    id: 'development',
    code: 'CAT // 02',
    title: 'Development',
    accent: 'cyan',
    summary: 'Modern web interfaces, responsive layouts, motion systems, and API-driven backends.',
    items: [
      { name: 'HTML', tag: 'Semantic · Accessible DOM', levelLabel: 'Core' },
      { name: 'CSS', tag: 'Grid · Flex · Animations', levelLabel: 'Core' },
      { name: 'React', tag: 'Hooks · Components · Vite', levelLabel: 'Strong' },
      { name: 'Node.js', tag: 'REST APIs · Tooling', levelLabel: 'Working' },
    ],
  },
  {
    id: 'other',
    code: 'CAT // 03',
    title: 'Hardware & Other',
    accent: 'lime',
    summary: 'Bridging physical sensors, version control workflows, and data-driven intelligence.',
    items: [
      { name: 'IoT', tag: 'ESP32 · MQTT · Telemetry', levelLabel: 'Strong' },
      { name: 'GitHub', tag: 'Git · Branches · CI Basics', levelLabel: 'Core' },
      { name: 'Machine Learning', tag: 'Scikit-Learn · Analytics', levelLabel: 'Exploring' },
      { name: 'Arduino', tag: 'Sensors · C++ · Prototyping', levelLabel: 'Strong' },
    ],
  },
];

export const projects = [
  {
    id: 'mine-subsidence',
    index: '01',
    title: 'Mine Subsidence Detection Prototype',
    category: 'IoT · Embedded Safety',
    year: '2026',
    status: 'PROTOTYPE',
    image: '/images/project-mine.jpg',
    description:
      'Hardware early-warning system combining ultrasonic displacement, tilt, and vibration sensors with a microcontroller node to detect ground-shift anomalies in real time.',
    highlights: [
      'Continuous sensor fusion for ground displacement & micro-vibrations',
      'Low-latency threshold alerts designed for underground safety',
      'Compact modular PCB architecture for rapid field testing',
    ],
    tech: ['ESP32', 'Arduino', 'C++', 'Ultrasonic', 'IoT'],
    repoUrl: 'https://github.com/Yashwanth-kumar-kancharla',
    liveUrl: '#contact',
    featured: true,
  },
  {
    id: 'restaurant-web',
    index: '02',
    title: 'Nocturne Dining Experience',
    category: 'Web · UI Engineering',
    year: '2026',
    status: 'DEPLOYED',
    image: '/images/project-restaurant.jpg',
    description:
      'Dark editorial restaurant website engineered for atmosphere and clarity, featuring interactive menu filtering, smooth scroll choreography, and responsive reservation flows.',
    highlights: [
      'Responsive grid and mobile-first menu browsing experience',
      'High-contrast culinary imagery with subtle parallax depth',
      'Accessible keyboard-navigable reservation modal & micro-interactions',
    ],
    tech: ['React', 'JavaScript', 'CSS3', 'GSAP', 'Vite'],
    repoUrl: 'https://github.com/yashwanthr',
    liveUrl: '#contact',
    featured: true,
  },
  {
    id: 'smart-iot-hub',
    index: '03',
    title: 'Environmental Telemetry Hub',
    category: 'IoT · Connected Systems',
    year: '2026',
    status: 'ACTIVE BUILD',
    image: '/images/project-iot.jpg',
    description:
      'Centralized smart monitoring hub that aggregates temperature, humidity, and air-quality packets from distributed sensor nodes into a clean live telemetry feed.',
    highlights: [
      'Structured JSON telemetry payloads streamed over Wi-Fi',
      'Modular node pairing designed for campus and lab deployments',
      'Power-conscious polling intervals for continuous operation',
    ],
    tech: ['IoT', 'Node.js', 'SQL', 'React', 'Arduino'],
    repoUrl: 'https://github.com/Yashwanth-kumar-kancharla',
    liveUrl: '#contact',
    featured: false,
  },
  {
    id: 'ml-anomaly-engine',
    index: '04',
    title: 'Sensor Anomaly ML Pipeline',
    category: 'Machine Learning · Python',
    year: '2026',
    status: 'RESEARCH',
    image: '/images/project-ml.jpg',
    description:
      'Predictive analytics workflow trained on synthetic and captured time-series readings to flag abnormal drift patterns before hardware thresholds are breached.',
    highlights: [
      'Python preprocessing pipeline for noisy multi-sensor streams',
      'Visual drift diagnostics comparing baseline vs. anomaly spikes',
      'Designed to pair directly with IoT edge hardware outputs',
    ],
    tech: ['Python', 'Machine Learning', 'SQL', 'Data Viz'],
    repoUrl: 'https://github.com/Yashwanth-kumar-kancharla',
    liveUrl: '#contact',
    featured: false,
  },
  {
    id: 'campus-edge-rover',
    index: '05',
    title: 'Autonomous Edge Rover Concept',
    category: 'College Project · Robotics',
    year: '2027',
    status: 'UPCOMING',
    image: '/images/project-edge.jpg',
    description:
      'Planned flagship college engineering project uniting obstacle avoidance, optical sensing, and web-based remote telemetry control on a compact rover platform.',
    highlights: [
      'Modular chassis roadmap for ultrasonic & camera sensor mounts',
      'Browser telemetry console for live battery and path state',
      'Bridges embedded firmware with React control interfaces',
    ],
    tech: ['Arduino', 'Python', 'React', 'IoT', 'Robotics'],
    repoUrl: 'https://github.com/Yashwanth-kumar-kancharla',
    liveUrl: '#contact',
    featured: false,
  },
];

export const journeyTimeline = [
  {
    year: '2025',
    title: 'Started B.Tech in Information Technology',
    subtitle: 'FOUNDATION',
    description:
      'Began undergraduate engineering studies in IT, building strong fundamentals in programming logic, Python, Java, and computer systems.',
    tags: ['Python', 'Java', 'Core CS'],
  },
  {
    year: '2026',
    title: 'Learning Full-Stack & IoT Development',
    subtitle: 'ACCELERATION',
    description:
      'Deepened skills in React, JavaScript, Node.js, and SQL while experimenting with Arduino and ESP32 sensor prototypes and motion-rich web interfaces.',
    tags: ['React', 'GSAP', 'Arduino'],
  },
  {
    year: '2027',
    title: 'Building Flagship Projects & ML Systems',
    subtitle: 'EXECUTION',
    description:
      'Scaling college projects like the Mine Subsidence Detection prototype, autonomous edge rover concepts, and applied machine learning pipelines.',
    tags: ['IoT Systems', 'ML', 'Open Source'],
  },
  {
    year: '2028',
    title: 'Internships & Career Opportunities',
    subtitle: 'LAUNCH',
    description:
      'Targeting high-impact software engineering and IoT product internships where strong UI craft meets reliable real-world systems.',
    tags: ['Full-Stack', 'Embedded', 'Production'],
  },
];

export const achievements = [
  {
    id: 'cert-web',
    type: 'CERTIFICATION',
    year: '2026',
    title: 'Modern Frontend & React Foundations',
    issuer: 'Self-Directed Track · Editable Entry',
    description:
      'Hands-on mastery of component architecture, responsive CSS layouts, and interactive animation workflows with Vite and React.',
    metric: 'VERIFIED BUILD',
  },
  {
    id: 'workshop-iot',
    type: 'WORKSHOP',
    year: '2026',
    title: 'Embedded IoT & Sensor Interfacing Lab',
    issuer: 'College Technical Club',
    description:
      'Practical prototyping workshop covering microcontroller wiring, calibration of ultrasonic/vibration sensors, and live serial telemetry.',
    metric: 'HARDWARE LAB',
  },
  {
    id: 'hack-safety',
    type: 'HACKATHON',
    year: '2026',
    title: 'Smart Mining Safety Concept Pitch',
    issuer: 'Innovation Challenge Prototype',
    description:
      'Presented the Mine Subsidence Detection architecture demonstrating affordable sensor nodes for proactive structural monitoring.',
    metric: 'PROTOTYPE DEMO',
  },
  {
    id: 'award-campus',
    type: 'ACHIEVEMENT',
    year: '2025–26',
    title: 'Active Builder & Peer Collaborator',
    issuer: 'Department of Information Technology',
    description:
      'Consistently turning classroom concepts into deployed web interfaces, documentation, and testable hardware experiments.',
    metric: 'ONGOING',
  },
];
