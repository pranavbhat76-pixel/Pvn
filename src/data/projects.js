export const projects = [
  {
    id: 'smart-room-planner',
    number: '01',
    title: 'Smart Room Planner',
    category: 'Interior Design & Room Planning Web Application',
    overview:
      'A prototype web application for planning room interiors and architecture. It lets users sketch out room layouts and arrange furniture digitally before committing to real-world changes.',
    problem:
      'Planning a room layout on paper or in imagination is error-prone — dimensions get misjudged and furniture often does not fit the way it was envisioned. This prototype addresses that gap for simple planning workflows.',
    features: [
      'Room layout planning interface (prototype)',
      'Furniture arrangement within room boundaries',
      'Saves planning data with Firebase backend',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Python', 'Firebase'],
    // TODO: add your links
    github: null, // e.g. 'https://github.com/pranavbhat76-pixel/smart-room-planner'
    demo: null,
    screenshots: [],
  },
  {
    id: 'secureshare',
    number: '02',
    title: 'SecureShare',
    category: 'Secure File Sharing with Expiring Links',
    overview:
      'A secure file-sharing application featuring secure file uploads, encrypted file storage, expiring sharing links and controlled file access.',
    problem:
      'Sharing files over chat or email often leaves copies on third-party servers with no control over how long they remain accessible. SecureShare gives the sender control: links expire, and access stays with the intended recipient.',
    architecture: [
      'React frontend for uploads, link generation and downloads',
      'FastAPI backend exposing a REST API',
      'SQLite for metadata (links, expiry times, access records)',
      'Encrypted file storage on the server; files served only through valid, unexpired links',
    ],
    security: [
      'Encrypted file storage at rest',
      'Expiring share links with configurable validity',
      'Controlled, link-based file access',
    ],
    tech: ['Python', 'FastAPI', 'React', 'SQLite'],
    // TODO: add your links
    github: null, // e.g. 'https://github.com/pranavbhat76-pixel/secureshare'
    demo: null,
    screenshots: [],
  },
];
