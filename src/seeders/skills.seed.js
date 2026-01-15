const skills = [
  // Programming
  {
    name: 'Object-Oriented Programming (OOP)',
    description: 'Master the fundamental concepts of Object-Oriented Programming including classes, objects, inheritance, polymorphism, encapsulation, and abstraction.  Learn to design and implement robust, reusable code structures.',
    category: 'Programming',
    difficulty: 'Intermediate',
    passingPercentage: 70,
    cooldownWeeks: 2,
    trendingScore: 95,
    totalAttempts: 1250,
    totalPasses: 890,
    isActive: true
  },
  {
    name: 'Python Programming',
    description: 'Learn Python from basics to advanced concepts.  Cover data types, control structures, functions, modules, file handling, and object-oriented programming in Python.',
    category: 'Programming',
    difficulty: 'Beginner',
    passingPercentage: 70,
    cooldownWeeks:  2,
    trendingScore:  98,
    totalAttempts:  2100,
    totalPasses: 1680,
    isActive: true
  },
  {
    name: 'Java Programming',
    description: 'Comprehensive Java programming covering syntax, OOP concepts, exception handling, collections framework, multithreading, and Java best practices.',
    category: 'Programming',
    difficulty: 'Intermediate',
    passingPercentage: 70,
    cooldownWeeks: 2,
    trendingScore: 88,
    totalAttempts:  1800,
    totalPasses: 1200,
    isActive: true
  },
  {
    name: 'C++ Programming',
    description: 'Learn C++ programming language including pointers, memory management, STL, templates, and object-oriented programming concepts.',
    category: 'Programming',
    difficulty: 'Intermediate',
    passingPercentage: 70,
    cooldownWeeks: 2,
    trendingScore: 75,
    totalAttempts:  950,
    totalPasses: 580,
    isActive: true
  },

  // Data Structures & Algorithms
  {
    name: 'Data Structures & Algorithms',
    description: 'Master essential data structures (arrays, linked lists, stacks, queues, trees, graphs, hash tables) and algorithms (sorting, searching, dynamic programming, greedy algorithms).',
    category: 'Data Structures & Algorithms',
    difficulty: 'Advanced',
    passingPercentage: 65,
    cooldownWeeks:  3,
    trendingScore: 92,
    totalAttempts:  1500,
    totalPasses: 750,
    isActive: true
  },
  {
    name: 'Algorithm Design & Analysis',
    description: 'Learn to design efficient algorithms, analyze time and space complexity using Big O notation, and solve complex computational problems.',
    category: 'Data Structures & Algorithms',
    difficulty: 'Advanced',
    passingPercentage: 65,
    cooldownWeeks: 3,
    trendingScore: 78,
    totalAttempts:  800,
    totalPasses: 320,
    isActive: true
  },

  // Computer Science Fundamentals
  {
    name: 'Computer Science Fundamentals',
    description: 'Core computer science concepts including computer architecture, operating systems basics, memory management, and fundamental computing principles.',
    category: 'Computer Science Fundamentals',
    difficulty: 'Beginner',
    passingPercentage:  70,
    cooldownWeeks:  2,
    trendingScore: 85,
    totalAttempts: 1100,
    totalPasses: 880,
    isActive: true
  },
  {
    name: 'Operating Systems Concepts',
    description: 'Understanding operating system concepts including process management, memory management, file systems, scheduling algorithms, and synchronization.',
    category: 'Computer Science Fundamentals',
    difficulty: 'Intermediate',
    passingPercentage: 70,
    cooldownWeeks: 2,
    trendingScore: 72,
    totalAttempts:  650,
    totalPasses: 420,
    isActive: true
  },
  {
    name: 'Computer Networks',
    description: 'Learn networking fundamentals including OSI model, TCP/IP, HTTP, DNS, routing, switching, and network security basics.',
    category: 'Computer Science Fundamentals',
    difficulty: 'Intermediate',
    passingPercentage: 70,
    cooldownWeeks:  2,
    trendingScore: 70,
    totalAttempts:  580,
    totalPasses: 390,
    isActive: true
  },

  // Web Development
  {
    name:  'HTML & CSS Fundamentals',
    description: 'Learn to create structured web pages with HTML5 and style them with CSS3. Covers semantic HTML, CSS selectors, flexbox, grid, and responsive design.',
    category: 'Web Development',
    difficulty: 'Beginner',
    passingPercentage: 75,
    cooldownWeeks:  1,
    trendingScore:  82,
    totalAttempts: 1900,
    totalPasses: 1600,
    isActive: true
  },
  {
    name: 'JavaScript Fundamentals',
    description: 'Master JavaScript basics including variables, data types, functions, DOM manipulation, events, ES6+ features, and asynchronous programming.',
    category: 'Web Development',
    difficulty: 'Beginner',
    passingPercentage: 70,
    cooldownWeeks:  2,
    trendingScore: 96,
    totalAttempts:  2200,
    totalPasses:  1540,
    isActive: true
  },
  {
    name: 'React. js Development',
    description: 'Build modern web applications with React.js.  Learn components, props, state, hooks, context API, and React best practices.',
    category: 'Web Development',
    difficulty: 'Intermediate',
    passingPercentage: 70,
    cooldownWeeks: 2,
    trendingScore:  90,
    totalAttempts:  1400,
    totalPasses: 840,
    isActive: true
  },
  {
    name: 'Node.js Backend Development',
    description: 'Server-side JavaScript with Node.js.  Learn Express.js, REST APIs, middleware, authentication, and database integration.',
    category: 'Web Development',
    difficulty: 'Intermediate',
    passingPercentage: 70,
    cooldownWeeks: 2,
    trendingScore: 87,
    totalAttempts:  1200,
    totalPasses: 720,
    isActive: true
  },

  // Database
  {
    name: 'SQL & Relational Databases',
    description: 'Master SQL queries, database design, normalization, joins, indexes, transactions, and relational database management systems.',
    category: 'Database',
    difficulty: 'Beginner',
    passingPercentage: 70,
    cooldownWeeks:  2,
    trendingScore: 80,
    totalAttempts: 1350,
    totalPasses: 1050,
    isActive: true
  },
  {
    name: 'MongoDB & NoSQL Databases',
    description: 'Learn NoSQL database concepts with MongoDB. Cover CRUD operations, aggregation, indexing, and schema design patterns.',
    category: 'Database',
    difficulty: 'Intermediate',
    passingPercentage: 70,
    cooldownWeeks: 2,
    trendingScore: 76,
    totalAttempts:  900,
    totalPasses: 630,
    isActive: true
  },

  // Cloud Computing
  {
    name:  'Cloud Computing Fundamentals',
    description: 'Introduction to cloud computing concepts, service models (IaaS, PaaS, SaaS), deployment models, and major cloud providers overview.',
    category: 'Cloud Computing',
    difficulty: 'Beginner',
    passingPercentage: 70,
    cooldownWeeks:  2,
    trendingScore: 74,
    totalAttempts:  700,
    totalPasses: 530,
    isActive: true
  },

  // Cybersecurity
  {
    name: 'Cybersecurity Fundamentals',
    description: 'Learn cybersecurity basics including threat landscape, security principles, encryption, authentication, and common vulnerabilities.',
    category: 'Cybersecurity',
    difficulty: 'Beginner',
    passingPercentage: 70,
    cooldownWeeks: 2,
    trendingScore: 79,
    totalAttempts:  850,
    totalPasses: 620,
    isActive: true
  },

  // Data Science
  {
    name:  'Data Science Fundamentals',
    description: 'Introduction to data science covering statistics, data analysis, visualization, and machine learning basics using Python.',
    category: 'Data Science',
    difficulty: 'Intermediate',
    passingPercentage: 70,
    cooldownWeeks: 2,
    trendingScore: 84,
    totalAttempts:  1050,
    totalPasses: 680,
    isActive: true
  },
  {
    name: 'Machine Learning Basics',
    description: 'Learn fundamental machine learning concepts including supervised/unsupervised learning, regression, classification, and model evaluation.',
    category: 'Data Science',
    difficulty: 'Advanced',
    passingPercentage: 65,
    cooldownWeeks:  3,
    trendingScore: 86,
    totalAttempts:  780,
    totalPasses: 390,
    isActive: true
  }
];

module.exports = skills;