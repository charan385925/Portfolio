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
  resumeAvailable: true,
  resumePath: '/resume/Charan_Resume.pdf',
  resumeLiveUrl: 'https://claude.ai/artifact/8M7vwHChsyS72jjcz6fdPi',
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
  { id: 'playground', label: 'Playground' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'resume', label: 'Resume' },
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
    id: 'programming',
    category: 'Programming',
    description: 'Writing structured application logic, object-oriented modules, and analytical scripts.',
    skills: [
      { name: 'Python', iconKey: 'python' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'Object-Oriented Programming', iconKey: 'oop' },
      { name: 'Programming Fundamentals', iconKey: 'fundamentals' },
    ],
  },
  {
    id: 'databases',
    category: 'Databases',
    description: 'Designing normalized relational schemas, indexing strategies, and SQL queries.',
    skills: [
      { name: 'SQL', iconKey: 'sql' },
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'SQLite', iconKey: 'sqlite' },
      { name: 'Relational Databases', iconKey: 'relational' },
      { name: 'Database Normalization', iconKey: 'normalization' },
      { name: 'Database Indexing', iconKey: 'indexing' },
    ],
  },
  {
    id: 'data-analysis',
    category: 'Data Analysis',
    description: 'Cleaning, transforming, and exploring structured datasets to surface insights.',
    skills: [
      { name: 'Microsoft Excel', iconKey: 'excel' },
      { name: 'Data Cleaning', iconKey: 'cleaning' },
      { name: 'Data Manipulation', iconKey: 'manipulation' },
      { name: 'Exploratory Data Analysis', iconKey: 'eda' },
      { name: 'Statistics', iconKey: 'statistics' },
    ],
  },
  {
    id: 'data-visualization',
    category: 'Data Visualization',
    description: 'Communicating findings clearly through interactive charts and visual storytelling.',
    skills: [
      { name: 'Data Visualization', iconKey: 'visualization' },
    ],
  },
  {
    id: 'business-intelligence',
    category: 'Business Intelligence',
    description: 'Applying analytical reasoning, automation, and AI workflows to solve practical problems.',
    skills: [
      { name: 'Problem Solving', iconKey: 'problemSolving' },
      { name: 'Generative AI', iconKey: 'genai' },
      { name: 'n8n', iconKey: 'n8n' },
      { name: 'Workflow Automation', iconKey: 'automation' },
    ],
  },
  {
    id: 'web-development',
    category: 'Web Development',
    description: 'Building responsive frontend interfaces and server-side APIs.',
    skills: [
      { name: 'HTML5', iconKey: 'html5' },
      { name: 'CSS3', iconKey: 'css3' },
      { name: 'React.js', iconKey: 'react' },
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'Express.js', iconKey: 'express' },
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

// Genuine portfolio connections for the Interactive Skills Constellation
export const skillConnections = {
  Python: {
    related: ['Data Cleaning', 'Data Manipulation', 'Exploratory Data Analysis', 'Statistics', 'SQL'],
    project: 'Data Analytics & Scripting Workflows',
    note: 'Used for data manipulation, exploratory analysis, and structured problem solving.',
  },
  SQL: {
    related: ['MySQL', 'SQLite', 'Relational Databases', 'Database Normalization', 'Database Indexing', 'Python'],
    project: 'Research Database System',
    note: 'Core language for relational querying, schema joins, and dataset aggregation.',
  },
  MySQL: {
    related: ['SQL', 'Relational Databases', 'Database Normalization', 'Database Indexing'],
    project: 'Research Database System',
    note: 'Primary RDBMS target for multi-table academic and research schemas.',
  },
  SQLite: {
    related: ['SQL', 'Relational Databases', 'Python'],
    project: 'Research Database System',
    note: 'Lightweight embedded SQL database for local analytical prototyping.',
  },
  'Relational Databases': {
    related: ['SQL', 'MySQL', 'SQLite', 'Database Normalization', 'Database Indexing'],
    project: 'Research Database System',
    note: 'Modeling entities, primary/foreign keys, and many-to-many junction tables.',
  },
  'Database Normalization': {
    related: ['SQL', 'MySQL', 'Relational Databases', 'Database Indexing'],
    project: 'Research Database System',
    note: 'Structuring tables cleanly to eliminate redundancy and maintain integrity.',
  },
  'Database Indexing': {
    related: ['SQL', 'MySQL', 'Relational Databases', 'Database Normalization'],
    project: 'Research Database System',
    note: 'Designing lookup paths to support efficient analytical query execution.',
  },
  'Microsoft Excel': {
    related: ['Data Cleaning', 'Data Manipulation', 'Statistics', 'Data Visualization'],
    project: 'Data Playground (Demo)',
    note: 'Spreadsheet modeling, pivot summaries, and quick tabular exploration.',
  },
  'Data Cleaning': {
    related: ['Python', 'Microsoft Excel', 'Data Manipulation', 'Exploratory Data Analysis'],
    project: 'Data Playground (Demo)',
    note: 'Standardizing formats, handling missing records, and preparing reliable datasets.',
  },
  'Data Manipulation': {
    related: ['Python', 'SQL', 'Data Cleaning', 'Exploratory Data Analysis'],
    project: 'Research Database System',
    note: 'Filtering, joining, and reshaping datasets for downstream analysis.',
  },
  'Exploratory Data Analysis': {
    related: ['Python', 'Statistics', 'Data Visualization', 'Data Cleaning'],
    project: 'Data Playground (Demo)',
    note: 'Uncovering distributions, trends, and relationships across variables.',
  },
  Statistics: {
    related: ['Exploratory Data Analysis', 'Python', 'Microsoft Excel', 'Data Visualization'],
    project: 'Data Playground (Demo)',
    note: 'Quantitative reasoning with averages, spread, and comparative metrics.',
  },
  'Data Visualization': {
    related: ['Exploratory Data Analysis', 'Microsoft Excel', 'Statistics', 'React.js'],
    project: 'Data Playground (Demo)',
    note: 'Translating quantitative metrics into interactive bar and trend charts.',
  },
  'React.js': {
    related: ['JavaScript', 'HTML5', 'CSS3', 'Data Visualization', 'Node.js'],
    project: 'Interactive Portfolio & Web UIs',
    note: 'Building component-based interactive interfaces and data views.',
  },
  JavaScript: {
    related: ['React.js', 'Node.js', 'Express.js', 'HTML5', 'CSS3'],
    project: 'Interactive Portfolio & Web UIs',
    note: 'Core web programming language across interactive frontend and backend logic.',
  },
  HTML5: {
    related: ['CSS3', 'JavaScript', 'React.js'],
    project: 'Netflix Clone',
    note: 'Semantic structure for accessible, responsive web layouts.',
  },
  CSS3: {
    related: ['HTML5', 'JavaScript', 'React.js'],
    project: 'Netflix Clone',
    note: 'Responsive media queries, grid/flexbox systems, and visual styling.',
  },
  'Node.js': {
    related: ['Express.js', 'JavaScript', 'React.js', 'SQL'],
    project: 'Full Stack Web Foundations',
    note: 'Server-side JavaScript runtime for APIs and backend services.',
  },
  'Express.js': {
    related: ['Node.js', 'JavaScript', 'SQL'],
    project: 'Full Stack Web Foundations',
    note: 'Minimal routing and middleware layer for REST endpoints.',
  },
  'Generative AI': {
    related: ['n8n', 'Workflow Automation', 'Python'],
    project: 'Claude Certified Architect - Foundations',
    note: 'Designing prompt-driven and AI-assisted productivity workflows.',
  },
  n8n: {
    related: ['Workflow Automation', 'Generative AI', 'JavaScript'],
    project: 'Workflow Automation Explorations',
    note: 'Visual node-based workflow orchestration across APIs and triggers.',
  },
  'Workflow Automation': {
    related: ['n8n', 'Generative AI', 'Problem Solving'],
    project: 'Workflow Automation Explorations',
    note: 'Automating repetitive data movement and operational steps.',
  },
  'Object-Oriented Programming': {
    related: ['Python', 'JavaScript', 'Programming Fundamentals', 'Problem Solving'],
    project: 'Computer Science Coursework',
    note: 'Modular class architecture and clean separation of responsibilities.',
  },
  'Programming Fundamentals': {
    related: ['Python', 'Object-Oriented Programming', 'Problem Solving'],
    project: 'Computer Science Coursework',
    note: 'Foundational control flow, algorithmic thinking, and data structures.',
  },
  'Problem Solving': {
    related: ['Programming Fundamentals', 'SQL', 'Exploratory Data Analysis', 'Workflow Automation'],
    project: 'Research Database System',
    note: 'Breaking complex requirements into structured, testable solutions.',
  },
  Git: {
    related: ['GitHub', 'Visual Studio Code'],
    project: 'All Repositories',
    note: 'Version control, branching, and change tracking.',
  },
  GitHub: {
    related: ['Git', 'Visual Studio Code'],
    project: 'Research Database System & Netflix Clone',
    note: 'Code hosting, documentation, and collaborative project sharing.',
  },
  'Visual Studio Code': {
    related: ['Git', 'GitHub', 'Python', 'JavaScript'],
    project: 'Primary Development Environment',
    note: 'Code authoring, SQL/Python editing, and local debugging.',
  },
};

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

// Clearly labelled demonstration dataset modeled after Research Database System schema
export const demoResearchDataset = [
  { id: 'PRJ-101', project: 'AI Data Pipeline', domain: 'AI & Data', quarter: 'Q1', periodGroup: 'Q1-Q2', budget: 145000, durationMonths: 18, teamSize: 6, agency: 'National Research Council' },
  { id: 'PRJ-102', project: 'Genomics Indexing', domain: 'Genomics', quarter: 'Q1', periodGroup: 'Q1-Q2', budget: 98500, durationMonths: 12, teamSize: 5, agency: 'BioHealth Foundation' },
  { id: 'PRJ-103', project: 'Climate Sensor Grid', domain: 'Climate', quarter: 'Q2', periodGroup: 'Q1-Q2', budget: 64000, durationMonths: 9, teamSize: 4, agency: 'Earth Observation Trust' },
  { id: 'PRJ-104', project: 'Campus Query Engine', domain: 'Systems', quarter: 'Q2', periodGroup: 'Q1-Q2', budget: 78000, durationMonths: 10, teamSize: 4, agency: 'Tech Innovation Board' },
  { id: 'PRJ-105', project: 'NLP Research Archive', domain: 'AI & Data', quarter: 'Q3', periodGroup: 'Q3-Q4', budget: 132000, durationMonths: 15, teamSize: 7, agency: 'National Research Council' },
  { id: 'PRJ-106', project: 'Protein Variant Store', domain: 'Genomics', quarter: 'Q3', periodGroup: 'Q3-Q4', budget: 112000, durationMonths: 14, teamSize: 5, agency: 'BioHealth Foundation' },
  { id: 'PRJ-107', project: 'Monsoon Telemetry DB', domain: 'Climate', quarter: 'Q4', periodGroup: 'Q3-Q4', budget: 86000, durationMonths: 11, teamSize: 4, agency: 'Earth Observation Trust' },
  { id: 'PRJ-108', project: 'Distributed Cache Lab', domain: 'Systems', quarter: 'Q4', periodGroup: 'Q3-Q4', budget: 94000, durationMonths: 12, teamSize: 5, agency: 'Tech Innovation Board' },
];

export const projects = [
  {
    id: 'research-database-system',
    number: '01',
    filterGroup: 'Data & Databases',
    title: 'Research Database System',
    category: 'Database Management & Data Analytics',
    technologies: ['SQL', 'Relational Database Management', 'ER Modeling', 'MySQL'],
    githubUrl: 'https://github.com/charan385925/Research-database-project',
    liveUrl: null,
    previewImage: '/images/research-project.svg',
    previewLabel: 'Illustrative Preview (Schema & Sample Query)',
    description:
      'Designed and implemented a relational database system to efficiently store, manage, process, and analyze research-related datasets using SQL.',
    caseStudy: {
      overview:
        'A structured relational database design created to organize multi-entity research project records, employee assignments, managerial hierarchy, and external funding agencies.',
      problemStatement:
        'Managing research budgets, project durations, employee workloads, and funding agency records in disconnected flat spreadsheets leads to data redundancy and inconsistent updates.',
      datasetScope:
        '5 core normalized relational tables (project, fundingagency, employee, employee_project, project_manager) documented alongside additional domain schemas (University Exam, Hotel Chain, Online Book Publishing).',
      approach:
        'Converted conceptual Entity-Relationship diagrams into normalized relational tables with explicit primary keys, foreign key constraints, and junction tables for many-to-many employee-project mappings.',
      outcomes:
        'Verified referential integrity across project assignments and budget tracking, with documented ER schema diagrams (project Table.pdf) and structured SQL definitions hosted on GitHub.',
    },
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
    filterGroup: 'Frontend Web',
    title: 'Netflix Clone',
    category: 'Frontend Web Development',
    technologies: ['HTML5', 'CSS3', 'Bootstrap 4'],
    githubUrl: 'https://github.com/charan385925/Netflix-_clone',
    liveUrl: null,
    previewImage: '/images/netflix-project.svg',
    previewLabel: 'Illustrative Preview (Responsive Streaming UI)',
    description:
      'Developed a Netflix-inspired web interface focused on responsive design, media presentation, and an engaging user experience across different devices.',
    caseStudy: {
      overview:
        'A responsive streaming landing page interface modeled after Netflix, emphasizing clear visual hierarchy, dark contrast, and multi-device adaptability.',
      problemStatement:
        'Media-heavy landing pages need to adapt hero banners, email capture forms, and alternating image-text rows cleanly from widescreen desktops down to narrow mobile viewports.',
      datasetScope:
        'Static frontend landing layout (netflix_clone/index.html and style.css) featuring hero navigation, email CTA banner, and four alternating feature showcase sections.',
      approach:
        'Combined semantic HTML5 and Bootstrap 4 flex/grid utilities with custom CSS3 media queries at 991px, 768px, and 480px breakpoints for fluid stacking and typography scaling.',
      outcomes:
        'Delivered a clean, responsive multi-section interface with consistent spacing and mobile-friendly form stacking across desktop, tablet, and smartphone screens.',
    },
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

export const verifiedAchievements = [
  {
    id: 'anthropic-claude-cert',
    title: 'Claude Certified Architect - Foundations',
    issuer: 'Anthropic',
    date: 'Issued Dec 03, 2026 · Expires Dec 03, 2027',
    status: 'Verified Credential',
    summary:
      'Verified certification from Anthropic recognizing foundational architectural competency in building and designing solutions with Claude.',
    verifyUrl: 'https://www.credly.com/badges/d7c8e7f6-42ed-4d19-a8ac-a5e250d5462a',
    fileUrl: '/certificates/claude-certificate.pdf',
  },
  {
    id: 'bits-pilani-cs',
    title: 'B.Sc. Computer Science — 7.8 CGPA',
    issuer: 'BITS Pilani, Hyderabad · 2024 — 2027',
    date: 'August 2024 – August 2027',
    status: 'Academic Standing',
    summary:
      'Developing a strong foundation in computer science fundamentals, DBMS, SQL, Python, OOP, and data analytics with practical project implementation.',
    verifyUrl: null,
    fileUrl: null,
  },
  {
    id: 'research-db-architecture',
    title: 'Research Database System — 5-Table Normalized Schema',
    issuer: 'Database Management & Data Analytics',
    date: 'Featured Project 01',
    status: 'SQL & ER Modeling',
    summary:
      'Modeled conceptual ER diagrams into normalized relational tables with primary/foreign keys and documented multi-domain schemas across four system domains.',
    verifyUrl: 'https://github.com/charan385925/Research-database-project',
    fileUrl: null,
  },
  {
    id: 'niat-participation',
    title: 'NIAT Program Certificate of Participation',
    issuer: 'NIAT · February 2026',
    date: 'Issued February 2026',
    status: 'Certificate Pending PDF',
    summary:
      'Certificate of Participation awarded by NIAT. Digital PDF copy is pending upload and will be linked once added.',
    verifyUrl: null,
    fileUrl: null,
  },
];
