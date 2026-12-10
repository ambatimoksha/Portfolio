import type {
  AboutInfo,
  AchievementItem,
  CareerInterest,
  CodingProfileItem,
  EducationItem,
  JourneyMilestone,
  LearningCourse,
  NavLinkItem,
  PersonalInfo,
  ProjectItem,
  SkillCategory,
} from '../types/portfolio';

// ============================================================================
// PERSONAL INFORMATION & LINKS
// Replace any optional URLs or photoUrl here to update the entire site.
// ============================================================================
export const personalInfo: PersonalInfo = {
  name: 'Ambati Moksha',
  initials: 'AM',
  mainHeading: 'Computer Science Graduate',
  professionalTitle: 'Aspiring Software Development Engineer',
  supportingTagline:
    'Java Developer | Backend Developer | Full-Stack Developer | Problem Solver',
  heroIntro:
    'Passionate about developing software applications, solving programming challenges, and continuously exploring modern technologies.',
  rotatingRoles: [
    'Java Developer',
    'Associate Software Engineer',
    'Backend Developer',
    'Full-Stack Developer',
    'Web Developer',
    'Software Development Engineer',
  ],
  identityHeadline:
    'Computer Science Graduate | Aspiring Software Engineer | Java & Full-Stack Developer',
  identityParagraphs: [
    'I am passionate about software development, programming, backend engineering, and building practical applications.',
    'I have good knowledge of Java, MySQL, HTML, CSS, and MERN stack technologies. I also practice Data Structures and Algorithms using Java to strengthen my programming fundamentals and problem-solving abilities.',
    'I enjoy exploring technologies, developing applications, understanding how systems work, and continuously improving my technical skills.',
    'Currently, I am pursuing Data Science training at 10K Coders Institute to expand my knowledge and explore data-driven technologies.',
    'I am enthusiastic about starting my professional journey, learning from experienced engineers, contributing to real-world applications, and growing as a software developer.',
  ],
  location: 'Hyderabad, India',
  email: 'mokshaambati2002@gmail.com',
  phone: '+91 7780476233',
  // To display your own portrait photo, place an image in public/profile.jpg and set photoUrl: '/profile.jpg'
  photoUrl: null,
  resumeUrl: '/Ambati_Moksha_Resume_Latest.pdf',
  resumeFileName: 'Ambati_Moksha_Resume.pdf',
  resumeObjective:
    'Seeking a role in your company where I can learn new skills, expand knowledge, and take the company to the next level.',
  interests: ['Listening to Music', 'Reading Novels'],
  // Set VITE_FORMSPREE_ENDPOINT in .env / Vercel Environment Variables to enable server-backed form submissions
  contactFormEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || '',
  socials: {
    github: 'https://github.com/ambatimoksha',
    linkedin: 'https://www.linkedin.com/in/ambatimoksha',
    leetcode: 'https://leetcode.com/u/Ambati_Moksha/',
    portfolio: 'https://portfolio-one-weld-57.vercel.app/',
    email: 'mailto:mokshaambati2002@gmail.com',
  },
};

export const navLinks: NavLinkItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'Journey' },
  { id: 'skills', label: 'Skills' },
  { id: 'career-interests', label: 'Career Interests' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'learning', label: 'Learning' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'profiles', label: 'Coding Profiles' },
  { id: 'contact', label: 'Contact' },
];

export const aboutInfo: AboutInfo = {
  paragraphs: [
    'I am a Computer Science Engineering graduate with a strong interest in software development, Java programming, backend engineering, and full-stack web development.',
    'I have good knowledge of Java, MySQL, HTML, CSS, and MERN stack technologies. I practice Data Structures and Algorithms using Java to improve my logical thinking and problem-solving skills.',
    'I have developed practical applications using modern technologies, including a travel listing and booking platform, a real-time video conferencing application, and a machine learning project focused on heart disease prediction.',
    'I am also expanding my technical knowledge through Data Science training at 10K Coders Institute.',
    'I enjoy learning new technologies, exploring technical challenges, and building applications that solve practical problems. I am looking forward to starting my career in software development and contributing to innovative engineering teams.',
  ],
  highlights: [
    {
      title: 'Software Development',
      description:
        'Building structured applications with Core Java, Object-Oriented Programming, MySQL relational databases, and full-stack web workflows.',
      icon: 'Code2',
    },
    {
      title: 'Problem Solving',
      description:
        'Practicing Data Structures and Algorithms in Java to sharpen analytical reasoning, debugging discipline, and code clarity.',
      icon: 'Cpu',
    },
    {
      title: 'Continuous Learning',
      description:
        'Expanding beyond full-stack web development through active Data Science training at 10K Coders Institute.',
      icon: 'Sparkles',
    },
  ],
};

// ============================================================================
// MY JOURNEY – INTERACTIVE TIMELINE
// Note: Graduation year (2024) is intentionally omitted here and placed only once in Education.
// ============================================================================
export const journeyMilestones: JourneyMilestone[] = [
  {
    id: 'milestone-btech',
    timestampLabel: '01 · B.Tech CSE (MRCEW)',
    type: 'education',
    status: 'completed',
    statusLabel: 'Completed',
    period: 'Undergraduate Foundation',
    title: 'Bachelor of Technology – Computer Science and Engineering',
    subtitle: 'Degree: Bachelor of Technology · Branch: Computer Science and Engineering',
    institution: 'Malla Reddy College of Engineering for Women',
    description:
      'Successfully completed my undergraduate education in Computer Science and Engineering, developing a foundation in programming, computer science concepts, and software development.',
    tags: ['Core Java', 'DBMS', 'Computer Networks', 'Programming Fundamentals'],
    jumpToSectionId: 'education',
    jumpLabel: 'View Education Details',
  },
  {
    id: 'milestone-mern',
    timestampLabel: '02 · MERN & Full-Stack Learning',
    type: 'development',
    status: 'completed',
    statusLabel: 'Completed',
    period: "Nov '25 – Jan '26 (Apna College)",
    title: 'Full-Stack Web Development and MERN Stack Learning',
    subtitle: 'Frontend & Backend Integration',
    institution: 'Practical Web & MERN Training',
    description:
      'Focused on learning modern web development technologies and understanding how frontend and backend applications work together. Gained practical knowledge of the MERN stack and full-stack application development.',
    tags: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB'],
    jumpToSectionId: 'skills',
    jumpLabel: 'Explore Technical Skills',
  },
  {
    id: 'milestone-projects',
    timestampLabel: '03 · Building Practical Applications',
    type: 'projects',
    status: 'completed',
    statusLabel: 'Completed',
    period: "Oct '23 – Jul '26",
    title: 'Building Practical Applications',
    subtitle: 'Full-Stack Web, Real-Time Communication & Machine Learning',
    institution: 'Applied Project Portfolio',
    description:
      'Applied technical concepts to practical projects, explored application development, worked with different technologies, and improved debugging, analytical thinking, and problem-solving skills.',
    highlights: [
      'Wanderlust – Travel Listing and Booking Platform',
      'Connectify – Real-Time Video Conferencing Application',
      'Heart Disease Prediction Using Machine Learning Techniques',
    ],
    tags: ['Wanderlust', 'Connectify', 'Heart Disease Prediction', 'Socket.IO', 'WebRTC'],
    jumpToSectionId: 'projects',
    jumpLabel: 'Inspect All Projects',
  },
  {
    id: 'milestone-datascience',
    timestampLabel: '04 · Data Science (Currently Pursuing)',
    type: 'learning',
    status: 'pursuing',
    statusLabel: 'CURRENTLY PURSUING',
    period: 'Current Learning',
    title: 'Exploring Data Science',
    subtitle: 'Data-Driven Problem Solving & Analytical Foundations',
    institution: '10K Coders Institute',
    description:
      'Currently pursuing Data Science training at 10K Coders Institute, expanding my technical knowledge and exploring data-driven problem-solving, data analysis, and related technologies.',
    tags: ['10K Coders Institute', 'Data Analysis', 'Data-Driven Thinking', 'Topics Expanding'],
    jumpToSectionId: 'learning',
    jumpLabel: 'View Ongoing Learning',
  },
  {
    id: 'milestone-next',
    timestampLabel: "05 · What's Next?",
    type: 'future',
    status: 'aspiration',
    statusLabel: 'Future Aspiration',
    period: 'Looking Ahead',
    title: "What's Next?",
    subtitle: 'Entry-Level Software Engineering Readiness',
    institution: 'Career Goal',
    description:
      'Continuously improving my programming fundamentals, strengthening Data Structures and Algorithms knowledge, exploring software engineering concepts, and working towards becoming a skilled Software Development Engineer.',
    tags: ['Java & DSA', 'Backend Engineering', 'System Fundamentals', 'SDE-1 Readiness'],
    jumpToSectionId: 'career-interests',
    jumpLabel: 'Explore Career Interests',
  },
];

// ============================================================================
// TECHNICAL SKILLS DASHBOARD (No fabricated percentages or progress bars)
// ============================================================================
export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    category: 'Programming Languages',
    subtitle: 'Primary language & additional language familiarity',
    icon: 'Code2',
    skills: [
      {
        name: 'Java',
        tier: 'Primary · Good Knowledge',
        description:
          'Primary programming language used for object-oriented design, programming fundamentals, and problem-solving.',
        highlights: [
          'Core Java',
          'Object-Oriented Programming',
          'Programming Fundamentals',
          'Problem-Solving',
          'DSA using Java',
        ],
      },
      {
        name: 'Python',
        tier: 'Additional · Partial Knowledge',
        description:
          'Additional programming knowledge applied in educational ML modeling and backend API scripting.',
        highlights: ['Core Syntax', 'Data & ML Project Usage', 'Foundational Scripting'],
      },
      {
        name: 'JavaScript',
        tier: 'Additional · Partial Knowledge',
        description:
          'Additional programming knowledge used while learning MERN stack development and client-server logic.',
        highlights: ['DOM & Events', 'Async Basics', 'Full-Stack Project Usage'],
      },
    ],
  },
  {
    id: 'databases',
    category: 'Databases',
    subtitle: 'Relational database querying & NoSQL project exposure',
    icon: 'Database',
    skills: [
      {
        name: 'MySQL',
        tier: 'Good Knowledge',
        description:
          'Strong grasp of relational database design, querying, and structured data operations.',
        highlights: [
          'SQL Queries',
          'Database Fundamentals',
          'Joins',
          'CRUD Operations',
          'Relational Concepts',
        ],
      },
      {
        name: 'MongoDB',
        tier: 'Practical Learning',
        description:
          'Learned and applied NoSQL document storage while building full-stack MERN projects.',
        highlights: ['Document Models', 'CRUD Integration', 'MERN Backend Usage'],
      },
    ],
  },
  {
    id: 'frontend',
    category: 'Web & Frontend Technologies',
    subtitle: 'Core markup, styling, and interactive UI learning',
    icon: 'Layout',
    skills: [
      {
        name: 'HTML',
        tier: 'Good Knowledge',
        description:
          'Semantic page structuring, accessible forms, and clean document layout foundations.',
        highlights: ['Semantic HTML5', 'Forms & Inputs', 'Accessible Markup'],
      },
      {
        name: 'CSS',
        tier: 'Good Knowledge',
        description:
          'Responsive styling, Flexbox/Grid layouts, and clean component presentation.',
        highlights: ['CSS3', 'Flexbox & Grid', 'Responsive Design'],
      },
      {
        name: 'React.js',
        tier: 'Practical Learning',
        description:
          'Learned component-based UI development and state handling through MERN stack projects.',
        highlights: ['Reusable Components', 'State & Props', 'Frontend Routing'],
      },
    ],
  },
  {
    id: 'backend-mern',
    category: 'Backend & MERN Ecosystem',
    subtitle: 'Server-side learning and full-stack project development',
    icon: 'Layers',
    skills: [
      {
        name: 'Node.js',
        tier: 'Practical Learning',
        description:
          'Learned server-side JavaScript execution and backend environment setup for full-stack apps.',
        highlights: ['Server Runtime', 'Package Management', 'Backend Setup'],
      },
      {
        name: 'Express.js',
        tier: 'Practical Learning',
        description:
          'Built RESTful backend routes, authentication workflows, and middleware pipelines in projects.',
        highlights: ['Routing & Middleware', 'REST Endpoints', 'Session & Auth'],
      },
    ],
  },
  {
    id: 'cs-fundamentals',
    category: 'Core CS & Problem Solving',
    subtitle: 'Engineering foundations that power reliable software',
    icon: 'Cpu',
    skills: [
      {
        name: 'Data Structures & Algorithms (Java)',
        tier: 'Primary · Good Knowledge',
        description:
          'Practicing arrays, strings, linked lists, stacks, queues, trees, and algorithmic problem-solving in Java.',
        highlights: ['Java DSA Practice', 'Time & Space Awareness', 'Logical Thinking'],
      },
      {
        name: 'Object-Oriented Programming',
        tier: 'Good Knowledge',
        description:
          'Encapsulation, inheritance, polymorphism, and abstraction applied in Java development.',
        highlights: ['Classes & Interfaces', 'Design Clarity', 'Modular Code'],
      },
      {
        name: 'Database Management Systems',
        tier: 'Good Knowledge',
        description:
          'Normalization, keys, schemas, and relational modeling fundamentals.',
        highlights: ['Schema Design', 'Keys & Constraints', 'Query Logic'],
      },
      {
        name: 'Programming Fundamentals & Problem-Solving',
        tier: 'Good Knowledge',
        description:
          'Breaking down requirements, tracing edge cases, and writing clean, debuggable logic.',
        highlights: ['Debugging', 'Control Flow', 'Structured Reasoning'],
      },
    ],
  },
  {
    id: 'tools-protocols',
    category: 'Developer Tools & Protocols',
    subtitle: 'Workflows and communication technologies used in projects',
    icon: 'Wrench',
    skills: [
      {
        name: 'Git & GitHub',
        tier: 'Practical Learning',
        description:
          'Version control, repository management, commits, and collaborative source tracking.',
        highlights: ['Git', 'GitHub', 'Source Versioning'],
      },
      {
        name: 'VS Code & REST APIs',
        tier: 'Practical Learning',
        description:
          'Daily development environment and designing/consuming HTTP JSON APIs.',
        highlights: ['VS Code', 'REST APIs', 'API Integration'],
      },
      {
        name: 'Socket.IO & WebRTC',
        tier: 'Practical Learning',
        description:
          'Applied real-time event signaling and peer-to-peer media communication in Connectify.',
        highlights: ['Socket.IO', 'WebRTC', 'Real-Time Events'],
      },
    ],
  },
];

// ============================================================================
// CAREER INTERESTS & OPPORTUNITIES
// ============================================================================
export const careerInterests: CareerInterest[] = [
  {
    id: 'associate-swe',
    title: 'Associate Software Engineer',
    track: 'Primary Engineering Focus',
    icon: 'Code2',
    description:
      'Entry-level software engineering role where I can apply CS fundamentals, write clean code, and grow under senior mentorship.',
    relevantSkills: ['Java', 'DSA', 'MySQL', 'Git & GitHub'],
  },
  {
    id: 'backend-dev',
    title: 'Backend Developer',
    track: 'Primary Engineering Focus',
    icon: 'Server',
    description:
      'Interested in server-side architecture, RESTful API design, database integration, and reliable business logic.',
    relevantSkills: ['Java', 'MySQL', 'Node.js', 'Express.js', 'REST APIs'],
  },
  {
    id: 'java-dev',
    title: 'Java Developer',
    track: 'Primary Engineering Focus',
    icon: 'Coffee',
    description:
      'Focused on leveraging Core Java, Object-Oriented Programming, and DSA problem-solving for structured application development.',
    relevantSkills: ['Core Java', 'OOP', 'DSA in Java', 'MySQL'],
  },
  {
    id: 'sde-1',
    title: 'Software Development Engineer (SDE-1)',
    track: 'Primary Engineering Focus',
    icon: 'Cpu',
    description:
      'Aspiring to contribute to production software systems while strengthening algorithmic thinking and engineering best practices.',
    relevantSkills: ['Java', 'Problem Solving', 'DBMS', 'Full-Stack Basics'],
  },
  {
    id: 'full-stack-dev',
    title: 'Full-Stack Developer',
    track: 'Full-Stack & Web Track',
    icon: 'Layers',
    description:
      'Building complete web applications from responsive user interfaces to backend endpoints and databases.',
    relevantSkills: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
  },
  {
    id: 'web-dev',
    title: 'Web Developer',
    track: 'Full-Stack & Web Track',
    icon: 'Globe',
    description:
      'Crafting clean, responsive, accessible web interfaces with structured HTML, CSS, and modern frontend components.',
    relevantSkills: ['HTML', 'CSS', 'JavaScript', 'React.js'],
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    track: 'Exploring via Learning',
    icon: 'BarChart3',
    description:
      'Additional area I am actively exploring through Data Science training at 10K Coders Institute and SQL fundamentals.',
    relevantSkills: ['SQL', 'Python', 'Data Analysis (Learning)'],
  },
  {
    id: 'ai-dev',
    title: 'AI Developer',
    track: 'Exploring via Learning',
    icon: 'BrainCircuit',
    description:
      'Exploratory interest sparked by my educational heart disease prediction project and ongoing Data Science coursework.',
    relevantSkills: ['Python', 'ML Basics (Educational)', 'Data Science (Learning)'],
  },
];

// ============================================================================
// MY PROJECTS – TURNING IDEAS INTO APPLICATIONS
// ============================================================================
export const projects: ProjectItem[] = [
  {
    id: 'wanderlust',
    title: 'Wanderlust',
    subtitle: 'Travel Listing and Booking Platform',
    timeline: "Feb '26 – Jul '26",
    category: 'Full-Stack Web',
    thumbnailType: 'wanderlust',
    screenshotUrl: null,
    problemStatement:
      'Travelers and hosts need a centralized, intuitive web platform to browse destination stays, manage property listings, and handle booking requests seamlessly.',
    objective:
      'To build a practical full-stack web application demonstrating user authentication, CRUD listing management, and relational/document database integration.',
    description:
      'A full-stack web application designed to allow users to explore travel destinations, view property listings, and manage booking-related functionality.',
    keyFeatures: [
      'User authentication and account workflows',
      'Travel and property listings discovery',
      'Listing creation and management functionality',
      'Booking functionality for travelers',
      'Persistent database integration',
    ],
    techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    myContribution:
      'Designed and implemented the full-stack application structure, connecting frontend listing views with backend Express.js routes, authentication checks, and database models.',
    challengesAndSolutions:
      'Coordinating state updates between listing management forms and backend API responses required structuring clear REST endpoints and consistent error handling across frontend and server routes.',
    // Replace null with your exact repository URL when pushed publicly
    githubUrl: null,
    githubPlaceholderNote: 'Repository URL can be added in src/data/portfolioData.ts',
    liveUrl: null,
  },
  {
    id: 'connectify',
    title: 'Connectify',
    subtitle: 'Real-Time Video Conferencing Application',
    category: 'Real-Time Web',
    thumbnailType: 'connectify',
    screenshotUrl: null,
    problemStatement:
      'Remote collaboration requires low-latency browser-based video communication where participants can create or join rooms and exchange messages in real time.',
    objective:
      'To understand and implement full-stack real-time communication concepts combining WebRTC media streams with Socket.IO signaling.',
    description:
      'A web-based video conferencing application designed to enable users to participate in online meetings and communicate in real time.',
    keyFeatures: [
      'Meeting creation and unique room codes',
      'Joining active online meetings',
      'Real-time peer communication',
      'In-meeting functionality and live chat',
      'Real-time event handling via WebSockets',
    ],
    techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Socket.IO', 'WebRTC'],
    myContribution:
      'Implemented the full-stack real-time meeting application, integrating Socket.IO event listeners for signaling and live messaging alongside WebRTC peer connections.',
    challengesAndSolutions:
      'Managing peer connection signaling and participant state synchronization in real time required careful ordering of Socket.IO room join/leave events and connection cleanup.',
    githubUrl: 'https://github.com/ambatimoksha/Connectify',
    liveUrl: null,
  },
  {
    id: 'heart-disease-prediction',
    title: 'Heart Disease Prediction Using Machine Learning',
    subtitle: 'Educational Machine Learning & Predictive Modeling Project',
    timeline: "Oct '23 – Mar '24",
    category: 'Educational ML',
    thumbnailType: 'heart-disease',
    screenshotUrl: null,
    problemStatement:
      'Early exploration of structured health-related attributes can help demonstrate how supervised machine learning models classify risk patterns from clinical datasets.',
    objective:
      'To explore how machine learning can be applied to healthcare-related data analysis and predictive modeling.',
    description:
      'A machine learning project focused on analyzing relevant health-related input features and predicting the possibility of heart disease using machine learning techniques.',
    keyFeatures: [
      'Structured tabular dataset analysis using the UCI Heart Disease Dataset',
      'Data preprocessing and exploratory visualization workflow',
      'Multi-algorithm model comparison across five classification algorithms',
      'Prediction workflow accepting structured health-related input features',
    ],
    techStack: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Matplotlib',
      'Seaborn',
      'Jupyter Notebook',
    ],
    myContribution:
      'Built the academic machine learning notebook workflow covering data exploration, preprocessing, training standard Scikit-learn classifiers, and comparing model outputs.',
    challengesAndSolutions:
      'Understanding how different classification algorithms respond to feature scaling and class distribution required organizing a consistent preprocessing pipeline before model comparison.',
    githubUrl: null,
    githubPlaceholderNote: 'Repository URL can be added in src/data/portfolioData.ts',
    liveUrl: null,
    mlDetails: {
      disclaimer:
        'Educational Machine Learning Project Notice: This project was developed purely for academic learning and exploration of predictive modeling—it is not a clinically validated medical diagnostic system.',
      datasetDescription:
        'UCI Heart Disease Dataset (structured clinical attributes related to cardiovascular health indicators). [Editable placeholder: Add exact record count and feature list verified from your notebook.]',
      dataPreprocessing:
        'Handled data loading, inspection for missing or inconsistent entries, and preparing input features and target labels for supervised classification.',
      exploratoryAnalysis:
        'Explored feature distributions and relationships using Matplotlib and Seaborn visualizations inside Jupyter Notebook.',
      algorithmsUsed: [
        'Logistic Regression',
        'Decision Tree',
        'Random Forest',
        'K-Nearest Neighbors (KNN)',
        'Support Vector Machine (SVM)',
      ],
      modelTrainingProcess:
        'Split the prepared dataset into training and testing subsets and trained each Scikit-learn classification algorithm consistently.',
      modelEvaluation:
        '[Editable placeholder: Add verified evaluation metrics—such as accuracy, precision, recall, or F1-score—directly from your Jupyter Notebook outputs. No metrics are fabricated here.]',
      predictionWorkflow:
        'Structured health-related input features are passed through the trained preprocessing/classification pipeline to output a binary educational prediction.',
      resultsAndObservations:
        'Observed comparative behavior across linear, tree-based, distance-based, and margin-based classifiers on structured clinical data. [Editable placeholder: Add specific observations from your experiment.]',
      technicalSteps: [
        '1. Dataset collection and understanding (UCI Heart Disease Dataset)',
        '2. Data cleaning and preprocessing (Pandas & NumPy)',
        '3. Exploratory data analysis (Matplotlib & Seaborn)',
        '4. Feature preparation for classification',
        '5. Model selection (5 Scikit-learn classifiers)',
        '6. Model training on training split',
        '7. Model evaluation (metrics recorded from notebook)',
        '8. Prediction using structured input features',
      ],
    },
  },
];

// ============================================================================
// EDUCATION (Graduation Year 2024 appears ONLY here)
// ============================================================================
export const educationList: EducationItem[] = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    branch: 'Computer Science and Engineering',
    institution: 'Malla Reddy College of Engineering for Women',
    location: 'Hyderabad',
    graduationYear: '2024',
    period: "Oct '20 – Nov '24",
    primary: true,
    notes: [
      'Studied core computer science subjects including Programming Fundamentals, Object-Oriented Programming, Data Structures, Database Management Systems, and Computer Networks.',
    ],
  },
  {
    degree: 'Intermediate (+1, +2) – ISC',
    institution: "St. Ann's High School",
    location: 'Hyderabad',
    period: "May '18 – Mar '20",
    primary: false,
  },
  {
    degree: 'School (10th) – ICSE',
    institution: "St. Martin's High School",
    location: 'Hyderabad',
    period: 'March 2018',
    primary: false,
  },
];

// ============================================================================
// COURSES & CONTINUOUS LEARNING
// ============================================================================
export const learningCourses: LearningCourse[] = [
  {
    id: 'data-science-10k',
    title: 'Data Science',
    institute: '10K Coders Institute',
    status: 'Currently Pursuing',
    description:
      'Currently pursuing Data Science training at 10K Coders Institute to build data analysis skills and explore data-driven technologies alongside software engineering.',
    technologies: ['Data Analysis (In Progress)', 'Data-Driven Problem Solving'],
    certificateUrl: null,
    featured: true,
  },
  {
    id: 'mern-apna-college',
    title: 'MERN Stack Development',
    institute: 'Apna College',
    status: 'Practical Learning',
    duration: "Nov '25 – Jan '26",
    description:
      'Learned full-stack web development using MongoDB, Express.js, React.js, and Node.js, applying concepts directly in full-stack projects.',
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    certificateUrl:
      'https://drive.google.com/file/d/1bEW08LsTWlU5XAyFesrZnp1sdDV6OzcB/view?usp=sharing',
  },
  {
    id: 'fullstack-learning',
    title: 'Full-Stack Web Development',
    status: 'Practical Learning',
    description:
      'Hands-on learning of frontend structure, styling, backend routing, REST APIs, and relational/NoSQL databases.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'MySQL', 'REST APIs'],
    certificateUrl: null,
  },
  {
    id: 'nptel-cn',
    title: 'Computer Networks and Internet Protocol',
    institute: 'NPTEL',
    status: 'Learning',
    duration: "Jan '23 – Apr '23",
    description:
      'Completed NPTEL coursework covering network layers, routing principles, TCP/IP protocols, and internet communication fundamentals.',
    technologies: ['Computer Networks', 'TCP/IP', 'Internet Protocols'],
    certificateUrl:
      'https://drive.google.com/file/d/1-2ZZ4LofG58fiTnt8-OhktRZhm5D53_d/view?usp=sharing',
  },
];

// ============================================================================
// ACHIEVEMENTS (Genuine & verifiable only)
// ============================================================================
export const achievements: AchievementItem[] = [
  {
    id: 'sih-participation',
    title: 'Smart India Hackathon (Internal Round) Participation',
    subtitle: 'Real-Time Vehicle Tracking System · Achievement Certificate',
    date: 'Sep 25, 2023',
    description:
      'Participated in the Smart India Hackathon (Internal Round) and received a participation/achievement certificate for working on a Real-Time Vehicle Tracking System concept.',
    type: 'Participation',
    icon: 'Award',
    link: 'https://drive.google.com/file/d/1Eh3kdwUhIbWc5-tm1lS3bBkkjlvErFTa/view?usp=sharing',
    linkLabel: 'View Certificate',
  },
  {
    id: 'project-expo',
    title: 'Project Expo – Weather Report Analysis',
    subtitle: 'Backend Development · Python & APIs',
    date: 'April 27, 2022',
    description:
      'Participated in the collegiate Project Expo and contributed to the backend implementation of a Weather Report Analysis project using Python and external APIs.',
    type: 'Project Expo',
    icon: 'Trophy',
    link: 'https://drive.google.com/file/d/1Tmq8jdiZOSsiHJqaE6EreqFbZiW-Ksfp/view?usp=sharing',
    linkLabel: 'View Certificate',
  },
  {
    id: 'verified-certifications',
    title: 'Verified Technical Coursework',
    subtitle: 'NPTEL & Apna College Certifications',
    date: '2023 – 2026',
    description:
      'Completed verifiable coursework in Computer Networks and Internet Protocol (NPTEL) and MERN Full-Stack Web Development (Apna College).',
    type: 'Certification',
    icon: 'BadgeCheck',
    link: null,
  },
  {
    id: 'dsa-milestones',
    title: 'Java & DSA Coding Practice',
    subtitle: 'Continuous Problem-Solving Discipline',
    date: 'Ongoing',
    description:
      'Practicing Data Structures and Algorithms in Java on LeetCode to strengthen logical reasoning and entry-level engineering readiness.',
    type: 'Coding Practice',
    icon: 'Code2',
    link: 'https://leetcode.com/u/Ambati_Moksha/',
    linkLabel: 'LeetCode Profile',
  },
];

// ============================================================================
// CODING PROFILES (No invented usernames, rankings, or statistics)
// ============================================================================
export const codingProfiles: CodingProfileItem[] = [
  {
    platform: 'GitHub',
    username: 'ambatimoksha',
    url: 'https://github.com/ambatimoksha',
    focus: 'Repositories & Project Code',
    description:
      'Hosting project source code, full-stack web builds, and ongoing coding practice repositories.',
    statsNote: 'Real-time stats not fabricated — visit profile to view live repositories.',
  },
  {
    platform: 'LeetCode',
    username: 'Ambati_Moksha',
    url: 'https://leetcode.com/u/Ambati_Moksha/',
    focus: 'Java · Data Structures & Algorithms',
    description:
      'Practicing algorithmic challenges and core data structures using Java for SDE preparation.',
    statsNote: 'Real-time stats not fabricated — visit profile for live submission history.',
  },
  {
    platform: 'HackerRank',
    username: null, // Editable placeholder: add your HackerRank username here
    url: null, // Editable placeholder: add your HackerRank profile URL here
    focus: 'Java · SQL · Problem Solving',
    description:
      'Platform slot ready to connect your HackerRank handle and verified badges.',
    statsNote: 'Add your HackerRank username & URL in src/data/portfolioData.ts.',
  },
  {
    platform: 'GeeksforGeeks',
    username: null, // Editable placeholder: add your GeeksforGeeks username here
    url: null, // Editable placeholder: add your GeeksforGeeks profile URL here
    focus: 'DSA · Core Computer Science',
    description:
      'Platform slot ready to connect your GeeksforGeeks profile and practice record.',
    statsNote: 'Add your GeeksforGeeks username & URL in src/data/portfolioData.ts.',
  },
];
