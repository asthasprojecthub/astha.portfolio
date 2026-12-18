import auditoriumRobot from './assets/auditorium-robot.jpeg';
import invertedPendulum from './assets/inverted-pendulum.jpg';
import stressDetection from './assets/stress-detection.jpeg';
import rover from './assets/rover.jpeg';

export const personal = {
  name: 'Astha Verma',
  headline: 'Robotics & AI Engineer',
  location: 'Ahmedabad, Gujarat, India',
  email: 'astha.verma2909@gmail.com',
  universityEmail: '25mir028@nirmauni.ac.in',
  linkedin: 'https://www.linkedin.com/in/verma-astha-0904x',
  github: 'https://github.com/asthasprojecthub',
  languages: ['English', 'Hindi', 'Gujarati'],
  summary:
    'M.Tech Robotics & AI student building intelligent systems across computer vision, autonomous navigation, embedded control, and full-stack applications.',
};

export const roleWords = [
  'AI/ML Engineer',
  'Robotics Developer',
  'Computer Vision Builder',
  'Embedded Systems Developer',
];

export const skillGroups = [
  {
    title: 'Artificial Intelligence',
    icon: 'brain',
    skills: ['Machine Learning', 'Deep Learning', 'CNN', 'YOLOv8', 'OpenCV', 'AI Algorithms'],
  },
  {
    title: 'Robotics & Control',
    icon: 'robot',
    skills: ['A* Path Planning', 'Autonomous Navigation', 'Sensor Fusion', 'Control Systems', 'Omni-wheel Kinematics'],
  },
  {
    title: 'Programming',
    icon: 'code',
    skills: ['Python', 'C', 'C++', 'Embedded C', 'Java', 'JavaScript'],
  },
  {
    title: 'Hardware & IoT',
    icon: 'chip',
    skills: ['Arduino', 'ESP32', 'Raspberry Pi', 'Servo Motors', 'Sensors', 'Serial Communication'],
  },
  {
    title: 'Web & Tools',
    icon: 'web',
    skills: ['MERN Stack', 'React', 'Web Development', 'MATLAB', 'Arduino IDE', 'CREO'],
  },
];

export const education = [
  {
    period: '2025 — 2027',
    title: 'M.Tech — Robotics & Artificial Intelligence',
    institution: 'Nirma University',
    result: 'CGPA: 7.95',
    description:
      'Advanced study in robotics, intelligent systems, computer vision, machine learning, and autonomous control.',
  },
  {
    period: '2021 — 2025',
    title: 'B.E. — Information Technology',
    institution: 'Sardar Vallabhbhai Patel Institute of Technology (GTU)',
    result: 'CGPA: 7.78',
    description:
      'Built a strong base in software engineering, full-stack development, data structures, and problem solving.',
  },
  {
    period: '2020 — 2021',
    title: 'Higher Secondary — Science',
    institution: 'Krishna Science School · GSEB',
    result: '76.92%',
    description: 'Completed higher secondary education with a science specialization.',
  },
  {
    period: '2017 — 2019',
    title: 'Secondary School',
    institution: 'Shree Gujarat Vidyut Board Vidhyalaya · GSEB',
    result: '75.83%',
    description: 'Completed secondary education under the Gujarat Secondary Education Board.',
  },
];

export const experience = [
  {
    period: 'May 2026 — Jul 2026',
    role: 'AI Intern',
    company: 'Nexus Automech Pvt. Ltd.',
    skills: ['AI Agents', 'RAG', 'Google Gemini', 'MERN Stack', 'Python', 'Industrial Automation'],
    description:
      'Built a full-stack web dashboard for internal operations, workflow management, and data visualization. Developing a Gemini-powered conversational AI chatbot with retrieval-based techniques for product recommendations and technical support on an industrial-automation e-commerce platform, plus an AI quality-control agent that analyses fabrication drawings and generates automated QC checklists.',
  },
  {
    period: 'Jan 2025 — Apr 2025',
    role: 'Full Stack Development Intern',
    company: 'KnackTech',
    skills: ['MERN Stack', 'ReactJS', 'Node.js', 'MongoDB', 'Agile Workflow', 'Testing & Debugging'],
    description:
      'Worked in a structured, milestone-driven development environment. Collaborated on testing, debugging, functional validation, technical communication, and project reporting in a Wipro-certified company.',
  },
  {
    period: 'Jul 2024 — Aug 2024',
    role: 'Web Development & Software Training',
    company: 'QSpiders',
    skills: ['HTML', 'CSS', 'JavaScript', 'Java', 'SQL', 'SDLC'],
    description:
      'Gained practical exposure to the software development life cycle, requirement understanding, feature validation, debugging, team communication, and technical documentation.',
  },
];

export const projects = [
  {
    id: 'auditorium-robot',
    title: 'Auditorium Service Robot',
    period: 'Jan 2026 — Apr 2026',
    category: 'Robotics',
    teamSize: 1,
    image: auditoriumRobot,
    visual: null,
    metric: 'Omni-directional',
    skills: ['Omni-wheel Kinematics', 'Arduino', 'Embedded C', 'Real-time Control'],
    description:
      'Developing an autonomous omni-directional service robot with microcontroller-based control, sensor integration, motor control, wireless communication, real-time navigation, and gesture-based human–robot interaction.',
  },
  {
    id: 'emotion-recognition',
    title: 'Face Emotion Recognition',
    period: 'Mar 2026 — Apr 2026',
    category: 'AI',
    teamSize: 1,
    visual: 'emotion',
    metric: '89% accuracy',
    skills: ['Python', 'CNN', 'OpenCV', 'Real-time Vision'],
    description:
      'Built a CNN-based facial emotion recognition model with face detection, preprocessing, and multi-class classification for real-time emotion prediction.',
  },
  {
    id: 'path-navigation',
    title: 'AI-Driven Path Navigation for Mobile Robot',
    period: 'Jan 2026 — Mar 2026',
    category: 'Robotics',
    visual: 'path',
    metric: 'A* planning',
    skills: ['Python', 'A* Algorithm', 'Path Planning', 'Motion Control'],
    description:
      'Simulated autonomous robot navigation using A* to calculate optimal paths in obstacle-rich environments, with motion control and real-time path updates for collision-free movement.',
  },
  {
    id: 'pothole-detection',
    title: 'Pothole Detection',
    period: 'Sep 2025 — Oct 2025',
    category: 'AI',
    teamSize: 1,
    visual: 'pothole',
    metric: '79% accuracy',
    skills: ['YOLOv8', 'CNN', 'Python', 'Computer Vision'],
    description:
      'Developed a YOLOv8 pothole detection system trained on annotated road images and evaluated with precision–recall metrics across diverse environmental conditions.',
  },
  {
    id: 'stress-detection',
    title: 'AI-Based Stress Detection',
    period: 'Aug 2025 — Dec 2025',
    category: 'AI',
    teamSize: 1,
    image: stressDetection,
    visual: null,
    metric: 'Multi-sensor',
    skills: ['Embedded C', 'Sensor Integration', 'Python', 'ML Classification'],
    description:
      'Created a real-time health monitoring system using embedded sensor acquisition and serial communication, then applied machine learning to classify physiological stress levels.',
  },
  {
    id: 'rover',
    title: 'Obstacle Avoidance & Path Following Rover',
    period: 'Sep 2025 — Oct 2025',
    category: 'Robotics',
    teamSize: 5,
    image: rover,
    visual: null,
    metric: 'Autonomous',
    skills: ['Sensor Fusion', 'Ultrasonic & IR', 'Motor Drivers', 'Embedded Programming'],
    description:
      'Designed an autonomous rover with obstacle detection and path-following capabilities by integrating a single-board controller, ultrasonic and infrared sensors, and motor drivers.',
  },
  {
    id: 'robotic-arm',
    title: '3-DOF Robotic Arm',
    period: 'Sep 2025 — Oct 2025',
    category: 'Embedded',
    visual: 'arm',
    metric: '3 degrees',
    skills: ['Arduino', 'Embedded C', 'Servo Motors', 'Gripper Mechanism'],
    description:
      'Designed a 3-DOF robotic arm controlled by potentiometers. Analog inputs are translated into smooth servo movements for precise positioning and pick-and-place operation.',
  },
  {
    id: 'qr-attendance',
    title: 'QR Code Student Attendance System',
    period: 'Jul 2024 — Nov 2024',
    category: 'Web',
    visual: 'qr',
    metric: 'Real-time logs',
    skills: ['Python', 'Arduino', 'React', 'Dashboard Development'],
    description:
      'Built a QR-based attendance workflow that records student scans with timestamps and provides a web dashboard for monitoring and reporting, reducing manual effort and proxy attendance.',
  },
  {
    id: 'inverted-pendulum',
    title: 'AI-Based Inverted Pendulum Control',
    period: 'Jul 2025 — Nov 2025',
    category: 'AI',
    teamSize: 1,
    image: invertedPendulum,
    visual: null,
    metric: 'Simulation',
    skills: ['Python', 'AI Algorithms', 'Control Systems', 'State Feedback'],
    description:
      'Developed a Python simulation that stabilizes an inverted pendulum using intelligent control logic and real-time state feedback, demonstrating dynamic-system stability analysis.',
  },
];

export const highlights = [
  {
    value: '1000+',
    title: 'Students Engaged',
    description: 'Selected for the Google Cloud Facilitator Program and supported cloud-learning initiatives.',
  },
  {
    value: '500+',
    title: 'Participants Managed',
    description: 'Co-Head of Prakarsh’24, a national-level technical event with cross-team coordination.',
  },
  {
    value: 'PSoC 6',
    title: 'Infineon Hackathon',
    description: 'Participated in a hands-on embedded innovation challenge using the PSoC 6 microcontroller.',
  },
];

export const softSkills = [
  'Analytical problem-solving',
  'Structured thinking',
  'Rapid and continuous learning',
  'Ownership and execution',
];
