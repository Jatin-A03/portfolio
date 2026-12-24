/**
 * Central projects list.
 * To add a new project, copy one of the objects below and fill in its details.
 * Leave `githubUrl` or `liveUrl` as `null` until you have the exact real URL.
 */
export const projects = [
  {
    id: 'producthub',
    number: '01',
    title: 'ProductHub',
    subtitle: 'Full-Stack E-Commerce Platform',
    description:
      'A full-stack e-commerce web application designed for browsing products, managing shopping flows, and handling backend data persistence.',
    technologies: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    features: [
      'Structured product listing and browsing experience',
      'Backend API handling with Node.js and Express.js',
      'Database-backed product and user data storage',
    ],
    githubUrl: null,
    liveUrl: null,
    featured: true,
  },
  {
    id: 'task-tracker',
    number: '02',
    title: 'Task Tracker',
    subtitle: 'Personal Productivity Web App',
    description:
      'A clean productivity web application for organizing daily tasks, tracking completion progress, and staying focused on priorities.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Create, update, and remove everyday tasks',
      'Track task completion status with a distraction-free UI',
      'Responsive layout built for desktop and mobile use',
    ],
    githubUrl: null,
    liveUrl: null,
    featured: true,
  },
  {
    id: 'blood-availability-finder',
    number: '03',
    title: 'Blood Availability Finder',
    subtitle: 'Hospital and Blood Availability Mapping',
    description:
      'A practical web application focused on helping users locate hospitals and view blood availability information in a clear, map-oriented interface.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js'],
    features: [
      'Hospital and blood-group availability lookup workflow',
      'Clear presentation of location-oriented availability data',
      'Designed with readability and quick access in mind',
    ],
    githubUrl: null,
    liveUrl: null,
    featured: true,
  },
];
