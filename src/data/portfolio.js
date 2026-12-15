export const personalInfo = {
  initials: 'CT',
  name: 'Charan Tummala',
  fullName: 'Tummala Ram Sri Charan',
  title: 'Aspiring Data Analyst & Full Stack Developer',
  greeting: "Hello, I'm",
  roles: [
    'Aspiring Data Analyst',
    'Data Analytics Enthusiast',
    'Data Storyteller',
    'Problem Solver',
    'Business Intelligence Enthusiast',
  ],
  heroDescription:
    'A Computer Science undergraduate passionate about data analytics, relational databases, and transforming raw, complex datasets into clear, actionable insights.',
  location: 'Pedanandipadu, Guntur, Andhra Pradesh, India',
  shortLocation: 'Andhra Pradesh, India',
  email: 'charantummala29@gmail.com',
  phone: '+91 9573652356',
  phoneHref: 'tel:+919573652356',
  whatsappNumber: '919573652356',
  whatsappMessage:
    'Hi Charan, I came across your portfolio and would like to connect with you regarding an opportunity.',
  github: 'https://github.com/charan385925',
  linkedin: 'https://www.linkedin.com/in/charan-tummala/',
  resumeAvailable: false,
  resumePath: '/resume/Charan_Resume.pdf',
  heroPortrait: '/images/hero-portrait-bw.webp',
  avatarImage: '/images/avatar-suit.webp',
  defaultEmailSubject: 'Career Opportunity | Tummala Ram Sri Charan',
  defaultEmailBody: `Hi Charan,

I came across your portfolio and would like to connect with you regarding an opportunity or collaboration.

Opportunity / Project Details:


Looking forward to hearing from you.

Best regards,
[Your Name]`,
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const aboutContent = {
  sectionNumber: '01',
  heading: 'About Me',
  statement: 'Transforming raw data into clear decisions through structured analysis and code.',
  paragraphs: [
    'I am Tummala Ram Sri Charan, a Computer Science undergraduate with a strong foundation in Data Analytics, Database Management, Full Stack Development, and Generative AI.',
    'My academic and hands-on learning has helped me build practical capabilities in SQL, Python, Microsoft Excel, relational database design, exploratory data analysis, and modern web technologies. I enjoy cleaning and modeling datasets, writing structured queries, and uncovering meaningful patterns.',
    'Alongside my analytical focus, I build responsive web interfaces and explore workflow automation with n8n. My goal is to grow as a data and technology professional who bridges analytical rigor with practical software solutions.',
  ],
  metrics: [
    { value: '7.8', label: 'Current CGPA' },
    { value: '02', label: 'Featured Projects' },
    { value: '2027', label: 'Expected Graduation' },
  ],
  careerInterests: 'Data Analytics, Database Management & Full Stack Development',
};

export const skillCategories = [
  {
    id: 'programming-databases',
    category: 'Programming & Databases',
    description: 'Designing normalized relational schemas, querying data, and building structured logic.',
    skills: [
      { name: 'SQL', iconKey: 'sql' },
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'SQLite', iconKey: 'sqlite' },
      { name: 'Python', iconKey: 'python' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'Database Normalization', iconKey: 'normalization' },
      { name: 'Database Indexing', iconKey: 'indexing' },
      { name: 'Object-Oriented Programming', iconKey: 'oop' },
    ],
  },
  {
    id: 'data-analysis',
    category: 'Data Analysis',
    description: 'Cleaning, structuring, and analyzing datasets to surface reliable patterns.',
    skills: [
      { name: 'Microsoft Excel', iconKey: 'excel' },
      { name: 'Data Cleaning', iconKey: 'cleaning' },
      { name: 'Data Manipulation', iconKey: 'manipulation' },
      { name: 'Exploratory Data Analysis', iconKey: 'eda' },
      { name: 'Statistics', iconKey: 'statistics' },
    ],
  },
  {
    id: 'visualization-bi',
    category: 'Data Visualization & Business Intelligence',
    description: 'Communicating findings clearly through structured reporting and analytical reasoning.',
    skills: [
      { name: 'Data Visualization', iconKey: 'visualization' },
      { name: 'Relational Databases', iconKey: 'relational' },
      { name: 'Problem Solving', iconKey: 'problemSolving' },
    ],
  },
  {
    id: 'web-automation',
    category: 'Web & Automation',
    description: 'Building responsive web applications and automated workflows.',
    skills: [
      { name: 'HTML5', iconKey: 'html5' },
      { name: 'CSS3', iconKey: 'css3' },
      { name: 'React.js', iconKey: 'react' },
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'Express.js', iconKey: 'express' },
      { name: 'Generative AI', iconKey: 'genai' },
      { name: 'n8n', iconKey: 'n8n' },
      { name: 'Workflow Automation', iconKey: 'automation' },
    ],
  },
  {
    id: 'development-tools',
    category: 'Development Tools',
    description: 'Managing source control, environments, and collaborative code workflows.',
    skills: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'Visual Studio Code', iconKey: 'vscode' },
    ],
  },
];

export const marqueeTechs = [
  { name: 'SQL', iconKey: 'sql' },
  { name: 'MySQL', iconKey: 'mysql' },
  { name: 'SQLite', iconKey: 'sqlite' },
  { name: 'Python', iconKey: 'python' },
  { name: 'Microsoft Excel', iconKey: 'excel' },
  { name: 'React.js', iconKey: 'react' },
  { name: 'JavaScript', iconKey: 'javascript' },
  { name: 'Node.js', iconKey: 'nodejs' },
  { name: 'Express.js', iconKey: 'express' },
  { name: 'HTML5', iconKey: 'html5' },
  { name: 'CSS3', iconKey: 'css3' },
  { name: 'n8n', iconKey: 'n8n' },
  { name: 'Git', iconKey: 'git' },
  { name: 'GitHub', iconKey: 'github' },
  { name: 'Visual Studio Code', iconKey: 'vscode' },
];

export const projects = [
  {
    id: 'research-database-system',
    number: '01',
    title: 'Research Database System',
    category: 'Database Management & Data Analytics',
    technologies: ['SQL', 'Relational Database Management', 'ER Modeling', 'MySQL'],
    githubUrl: 'https://github.com/charan385925/Research-database-project',
    liveUrl: null,
    previewImage: '/images/research-project.svg',
    previewLabel: 'Illustrative Preview (Schema & Sample Query)',
    description:
      'Designed and implemented a relational database system to efficiently store, manage, process, and analyze research-related datasets using SQL.',
    features: [
      'Designed a normalized 5-table relational schema (project, fundingagency, employee, employee_project, and project_manager) with primary and foreign key constraints.',
      'Modeled Entity-Relationship (ER) diagrams mapping many-to-many employee assignments, project manager hierarchies, and funding agency records.',
      'Structured tables to track project durations, budget allocations, employee salaries, and agency metadata with referential integrity.',
      'Included multi-domain relational schemas in the repository covering University Examination, Hotel Chain, and Online Book Publishing systems.',
    ],
    schemaTables: [
      {
        name: 'project',
        columns: ['Project_ID (PK)', 'Name VARCHAR(100)', 'Duration INT', 'Budget DECIMAL(12,2)'],
      },
      {
        name: 'fundingagency',
        columns: ['Agency_ID (PK)', 'Name VARCHAR(100)', 'Address VARCHAR(255)'],
      },
      {
        name: 'employee',
        columns: ['SSN (PK)', 'Emp_Name VARCHAR(50)', 'Salary DECIMAL(10,0)'],
      },
      {
        name: 'employee_project',
        columns: ['SSN (FK)', 'Project_ID (FK)', 'Manager_SSN INT'],
      },
      {
        name: 'project_manager',
        columns: ['Project_ID (FK)', 'Manager_SSN (FK)'],
      },
    ],
    sampleSql: `SELECT p.Name AS Project, p.Budget, e.Emp_Name AS Manager
FROM project p
JOIN project_manager pm ON p.Project_ID = pm.Project_ID
JOIN employee e ON pm.Manager_SSN = e.SSN
ORDER BY p.Budget DESC;`,
  },
  {
    id: 'netflix-clone',
    number: '02',
    title: 'Netflix Clone',
    category: 'Frontend Web Development',
    technologies: ['HTML5', 'CSS3', 'Bootstrap 4'],
    githubUrl: 'https://github.com/charan385925/Netflix-_clone',
    liveUrl: null,
    previewImage: '/images/netflix-project.svg',
    previewLabel: 'Illustrative Preview (Responsive Streaming UI)',
    description:
      'Developed a Netflix-inspired web interface focused on responsive design, media presentation, and an engaging user experience across different devices.',
    features: [
      'Designed and implemented a responsive landing interface using semantic HTML5, custom CSS3, and Bootstrap 4 grid utilities.',
      'Built a full-height dark hero banner featuring brand header actions (Language selector & Sign In) and an email call-to-action form.',
      'Structured alternating media and text feature sections ("Enjoy on your TV", "Download your shows to watch offline", "Watch everywhere", and "Create profiles for kids").',
      'Configured responsive CSS media queries (991px, 768px, and 480px breakpoints) for mobile, tablet, and desktop layouts.',
    ],
  },
];

export const educationData = [
  {
    id: 'bits-pilani',
    yearsLabel: '2024 — 2027',
    degree: 'Bachelor of Science in Computer Science',
    institution: 'BITS Pilani, Hyderabad',
    duration: 'August 2024 – August 2027',
    status: 'Currently Pursuing',
    cgpa: '7.8',
    description:
      'Developed a strong foundation in computer science fundamentals, programming, and database management through academic coursework. Continuously expanding my knowledge of data analytics, SQL, Python, and data visualization while enhancing my analytical and problem-solving skills through practical learning.',
    coursework: [
      'Database Management Systems',
      'Computer Science Fundamentals',
      'Programming',
      'Object-Oriented Programming',
      'Data Analytics',
      'SQL',
      'Python',
    ],
  },
];

export const certificationsData = [
  {
    id: 'claude-certified',
    title: 'Claude Certified Architect - Foundations',
    displaySubtitle: 'Claude Certified Certificate',
    issuer: 'Anthropic',
    date: 'December 2026',
    issuedDetail: 'Issued Dec 03, 2026 · Expires Dec 03, 2027',
    fileUrl: '/certificates/claude-certificate.pdf',
    fileName: 'claude-certificate.pdf',
    verifyUrl: 'https://www.credly.com/badges/d7c8e7f6-42ed-4d19-a8ac-a5e250d5462a',
    available: true,
    description:
      'Verified certification from Anthropic recognizing foundational architectural competency in building and designing solutions with Claude.',
  },
  {
    id: 'niat-participation',
    title: 'Certificate of Participation',
    displaySubtitle: 'NIAT Program Participation',
    issuer: 'NIAT',
    date: 'February 2026',
    issuedDetail: 'Issued February 2026',
    fileUrl: null,
    fileName: null,
    verifyUrl: null,
    available: false,
    description:
      'Certificate of Participation awarded by NIAT. Digital PDF copy is pending upload and will be linked once added.',
  },
];

export const softSkillsData = [
  { title: 'Teamwork', icon: 'Users', emphasis: 'medium' },
  { title: 'Communication', icon: 'MessageSquare', emphasis: 'medium' },
  { title: 'Problem Solving', icon: 'Lightbulb', emphasis: 'bold' },
  { title: 'Time Management', icon: 'Clock', emphasis: 'medium' },
  { title: 'Adaptability', icon: 'RefreshCw', emphasis: 'medium' },
];
