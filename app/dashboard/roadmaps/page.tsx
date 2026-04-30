"use client"

import { useState, useEffect } from "react"
import { RoadmapCard } from "@/components/roadmap/roadmap-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Plus } from "lucide-react"
import { CreateRoadmapModal } from "@/components/roadmap/create-roadmap-modal"

const roadmaps = [
  {
    id: "react-fundamentals",
    title: "React Fundamentals",
    description:
      "Learn the core concepts of React including components, props, state, and hooks. Perfect for beginners starting their React journey.",
    category: "Frontend",
    difficulty: "Beginner" as const,
    duration: "4 weeks",
    totalSteps: 15,
    completedSteps: 13,
    enrolledUsers: 1247,
    isEnrolled: true,
    progress: 87,
    steps: [
      "Introduction to React and JSX",
      "Creating Components",
      "Props and State Management",
      "Event Handling",
      "Conditional Rendering",
      "Lists and Keys",
      "Forms in React",
      "Component Lifecycle",
      "React Hooks (useState, useEffect)",
      "Context API",
      "React Router",
      "State Management with Redux",
      "Testing React Components",
      "Performance Optimization",
      "Deployment Strategies",
    ],
    tools: ["React", "JSX", "Webpack", "Babel", "Create React App", "React DevTools", "Jest", "React Testing Library"],
  },
  {
    id: "javascript-advanced",
    title: "Advanced JavaScript",
    description:
      "Master advanced JavaScript concepts including closures, prototypes, async programming, and modern ES6+ features.",
    category: "Programming",
    difficulty: "Advanced" as const,
    duration: "6 weeks",
    totalSteps: 20,
    completedSteps: 0,
    enrolledUsers: 892,
    isEnrolled: false,
    progress: 0,
    steps: [
      "Closures and Scope",
      "Prototypes and Inheritance",
      "Async Programming",
      "Promises",
      "Async/Await",
      "Generators",
      "Modules",
      "ES6+ Features",
      "Decorators",
      "Proxy Objects",
      "Reflect API",
      "Intl API",
      "Web Workers",
      "Service Workers",
      "WebAssembly",
    ],
    tools: ["JavaScript", "Node.js", "npm", "Webpack", "Babel", "Jest", "ESLint", "VS Code"],
  },
  {
    id: "nodejs-backend",
    title: "Node.js Backend Development",
    description:
      "Build scalable backend applications with Node.js, Express, and MongoDB. Learn API development and database integration.",
    category: "Backend",
    difficulty: "Intermediate" as const,
    duration: "8 weeks",
    totalSteps: 18,
    completedSteps: 8,
    enrolledUsers: 654,
    isEnrolled: true,
    progress: 44,
    steps: [
      "Node.js Fundamentals",
      "Express Framework",
      "Routing in Express",
      "Middleware",
      "Error Handling",
      "RESTful APIs",
      "GraphQL",
      "Database Integration - MongoDB",
      "Database Integration - MySQL",
      "Authentication and Authorization",
      "Testing with Mocha and Chai",
      "Deployment Strategies",
      "Monitoring and Logging",
      "Scalability Techniques",
      "Security Best Practices",
    ],
    tools: ["Node.js", "Express", "MongoDB", "MySQL", "Mocha", "Chai", "Postman", "Docker", "Nginx"],
  },
  {
    id: "python-basics",
    title: "Python Programming Basics",
    description:
      "Start your programming journey with Python. Learn syntax, data structures, and fundamental programming concepts.",
    category: "Programming",
    difficulty: "Beginner" as const,
    duration: "5 weeks",
    totalSteps: 12,
    completedSteps: 0,
    enrolledUsers: 2156,
    isEnrolled: false,
    progress: 0,
    steps: [
      "Python Syntax",
      "Variables and Data Types",
      "Control Structures",
      "Functions",
      "Modules",
      "Object-Oriented Programming",
      "File Handling",
      "Exception Handling",
      "Regular Expressions",
      "Data Structures - Lists",
      "Data Structures - Tuples",
      "Data Structures - Dictionaries",
    ],
    tools: [
      "Python",
      "pip",
      "virtualenv",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Flask",
      "Django",
      "FastAPI",
      "pytest",
      "Jupyter",
    ],
  },
  {
    id: "web-design",
    title: "Modern Web Design",
    description:
      "Learn modern web design principles, CSS Grid, Flexbox, and responsive design techniques for beautiful websites.",
    category: "Design",
    difficulty: "Intermediate" as const,
    duration: "6 weeks",
    totalSteps: 16,
    completedSteps: 0,
    enrolledUsers: 743,
    isEnrolled: false,
    progress: 0,
    steps: [
      "HTML5 Fundamentals",
      "CSS3 Fundamentals",
      "Responsive Design",
      "CSS Grid",
      "Flexbox",
      "Media Queries",
      "Bootstrap Framework",
      "Tailwind CSS",
      "Sass",
      "JavaScript for Design",
      "Animations with CSS",
      "Animations with JavaScript",
      "Accessibility Principles",
      "SEO Basics",
      "Performance Optimization",
    ],
    tools: [
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
      "Tailwind CSS",
      "Sass",
      "Webpack",
      "Babel",
      "Create React App",
      "React DevTools",
      "Jest",
      "React Testing Library",
    ],
  },
  {
    id: "data-structures",
    title: "Data Structures & Algorithms",
    description:
      "Master fundamental data structures and algorithms essential for technical interviews and efficient programming.",
    category: "Computer Science",
    difficulty: "Advanced" as const,
    duration: "10 weeks",
    totalSteps: 25,
    completedSteps: 0,
    enrolledUsers: 1089,
    isEnrolled: false,
    progress: 0,
    steps: [
      "Arrays",
      "Linked Lists",
      "Stacks",
      "Queues",
      "Trees",
      "Graphs",
      "Hash Tables",
      "Sorting Algorithms",
      "Searching Algorithms",
      "Dynamic Programming",
      "Greedy Algorithms",
      "Backtracking",
      "Divide and Conquer",
      "Graph Algorithms",
      "Advanced Data Structures",
      "Algorithm Analysis",
      "Complexity Theory",
      "NP-Completeness",
      "Heuristics and Approximation Algorithms",
      "Parallel and Distributed Algorithms",
      "Cryptography Algorithms",
      "Machine Learning Algorithms",
      "Deep Learning Basics",
      "Neural Networks",
      "Final Project Implementation",
    ],
    tools: ["Python", "Java", "C++", "JavaScript", "Node.js", "npm", "Webpack", "Babel", "Jest", "ESLint", "VS Code"],
  },
  // Competitive Exams
  {
    id: "tcs-nqt",
    title: "TCS NQT Preparation",
    description:
      "Complete preparation guide for TCS National Qualifier Test covering aptitude, programming, and technical skills.",
    category: "Competitive Exams",
    difficulty: "Intermediate" as const,
    duration: "8 weeks",
    totalSteps: 24,
    completedSteps: 0,
    enrolledUsers: 3247,
    isEnrolled: false,
    progress: 0,
    steps: [
      "Quantitative Aptitude - Number Systems",
      "Quantitative Aptitude - Percentages",
      "Quantitative Aptitude - Profit & Loss",
      "Quantitative Aptitude - Time & Work",
      "Quantitative Aptitude - Time & Distance",
      "Quantitative Aptitude - Simple & Compound Interest",
      "Logical Reasoning - Puzzles",
      "Logical Reasoning - Blood Relations",
      "Logical Reasoning - Coding-Decoding",
      "Logical Reasoning - Direction Sense",
      "Verbal Ability - Reading Comprehension",
      "Verbal Ability - Grammar",
      "Verbal Ability - Vocabulary",
      "Programming Concepts - C Basics",
      "Programming Concepts - Data Structures",
      "Programming Concepts - Algorithms",
      "Programming Concepts - OOPS",
      "Database Management Systems",
      "Operating Systems Fundamentals",
      "Computer Networks Basics",
      "Mock Tests - Quantitative",
      "Mock Tests - Logical Reasoning",
      "Mock Tests - Verbal Ability",
      "Full Length Mock Tests",
    ],
    tools: ["C Programming", "Data Structures", "DBMS", "OS Concepts", "Networking", "Mock Test Platform"],
  },
  {
    id: "gate-preparation",
    title: "GATE Preparation",
    description: "Comprehensive GATE exam preparation covering all computer science fundamentals and advanced topics.",
    category: "Competitive Exams",
    difficulty: "Advanced" as const,
    duration: "16 weeks",
    totalSteps: 40,
    completedSteps: 0,
    enrolledUsers: 2156,
    isEnrolled: false,
    progress: 0,
    steps: [
      "Engineering Mathematics - Linear Algebra",
      "Engineering Mathematics - Calculus",
      "Engineering Mathematics - Probability",
      "Engineering Mathematics - Discrete Mathematics",
      "Digital Logic - Boolean Algebra",
      "Digital Logic - Combinational Circuits",
      "Digital Logic - Sequential Circuits",
      "Computer Organization - Machine Instructions",
      "Computer Organization - Memory Hierarchy",
      "Computer Organization - I/O Systems",
      "Programming & Data Structures - C Programming",
      "Programming & Data Structures - Arrays & Linked Lists",
      "Programming & Data Structures - Stacks & Queues",
      "Programming & Data Structures - Trees",
      "Programming & Data Structures - Graphs",
      "Algorithms - Searching & Sorting",
      "Algorithms - Dynamic Programming",
      "Algorithms - Greedy Algorithms",
      "Theory of Computation - Finite Automata",
      "Theory of Computation - Context-Free Grammars",
      "Theory of Computation - Turing Machines",
      "Compiler Design - Lexical Analysis",
      "Compiler Design - Syntax Analysis",
      "Compiler Design - Code Generation",
      "Operating Systems - Process Management",
      "Operating Systems - Memory Management",
      "Operating Systems - File Systems",
      "Database Management - ER Model",
      "Database Management - Relational Model",
      "Database Management - SQL",
      "Database Management - Normalization",
      "Computer Networks - OSI Model",
      "Computer Networks - TCP/IP",
      "Computer Networks - Routing Algorithms",
      "Software Engineering - SDLC Models",
      "Software Engineering - Testing",
      "Previous Year Questions Practice",
      "Mock Tests - Subject Wise",
      "Full Length Mock Tests",
      "Revision and Final Preparation",
    ],
    tools: ["C/C++", "Data Structures", "DBMS", "OS", "Networks", "Compiler Design", "Mock Test Platform"],
  },
  {
    id: "ssc-cgl",
    title: "SSC CGL Preparation",
    description:
      "Staff Selection Commission Combined Graduate Level exam preparation with quantitative aptitude and reasoning.",
    category: "Competitive Exams",
    difficulty: "Intermediate" as const,
    duration: "12 weeks",
    totalSteps: 30,
    completedSteps: 0,
    enrolledUsers: 1892,
    isEnrolled: false,
    progress: 0,
    steps: [
      "Quantitative Aptitude - Arithmetic",
      "Quantitative Aptitude - Algebra",
      "Quantitative Aptitude - Geometry",
      "Quantitative Aptitude - Mensuration",
      "Quantitative Aptitude - Data Interpretation",
      "Logical Reasoning - Series",
      "Logical Reasoning - Analogy",
      "Logical Reasoning - Classification",
      "Logical Reasoning - Coding-Decoding",
      "Logical Reasoning - Blood Relations",
      "Logical Reasoning - Direction Sense",
      "Logical Reasoning - Input Output",
      "Logical Reasoning - Decision Making",
      "Logical Reasoning - Syllogism",
      "Logical Reasoning - Statement and Assumption",
      "Logical Reasoning - Statement and Conclusion",
      "Logical Reasoning - Cause and Effect",
      "Logical Reasoning - Assertion and Reasoning",
      "Logical Reasoning - Course of Action",
      "Logical Reasoning - Statement and Course of Action",
      "Logical Reasoning - Incomplete Statement",
      "Logical Reasoning - Verbal Reasoning",
      "Logical Reasoning - Non-Verbal Reasoning",
      "Mock Tests - Quantitative",
      "Mock Tests - Logical Reasoning",
      "Full Length Mock Tests",
    ],
    tools: ["Quantitative Aptitude Books", "Logical Reasoning Books", "Mock Test Platform"],
  },
  {
    id: "ssc-chsl",
    title: "SSC CHSL Preparation",
    description:
      "Combined Higher Secondary Level exam preparation covering English, quantitative aptitude, and general knowledge.",
    category: "Competitive Exams",
    difficulty: "Beginner" as const,
    duration: "10 weeks",
    totalSteps: 25,
    completedSteps: 0,
    enrolledUsers: 1543,
    isEnrolled: false,
    progress: 0,
    steps: [
      "English Language - Vocabulary",
      "English Language - Grammar",
      "English Language - Reading Comprehension",
      "English Language - Sentence Arrangement",
      "English Language - Error Detection",
      "Quantitative Aptitude - Arithmetic",
      "Quantitative Aptitude - Algebra",
      "Quantitative Aptitude - Geometry",
      "Quantitative Aptitude - Mensuration",
      "Quantitative Aptitude - Data Interpretation",
      "General Knowledge - Current Affairs",
      "General Knowledge - Static GK",
      "General Knowledge - History",
      "General Knowledge - Geography",
      "General Knowledge - Economics",
      "General Knowledge - Polity",
      "General Knowledge - Science",
      "Mock Tests - English",
      "Mock Tests - Quantitative",
      "Mock Tests - General Knowledge",
      "Full Length Mock Tests",
    ],
    tools: ["English Language Books", "Quantitative Aptitude Books", "General Knowledge Books", "Mock Test Platform"],
  },
  {
    id: "banking-exams",
    title: "Banking Exams Preparation",
    description:
      "Comprehensive preparation for banking sector exams including IBPS, SBI, and other banking recruitment tests.",
    category: "Competitive Exams",
    difficulty: "Intermediate" as const,
    duration: "14 weeks",
    totalSteps: 35,
    completedSteps: 0,
    enrolledUsers: 2034,
    isEnrolled: false,
    progress: 0,
    steps: [
      "English Language - Vocabulary",
      "English Language - Grammar",
      "English Language - Reading Comprehension",
      "Quantitative Aptitude - Arithmetic",
      "Quantitative Aptitude - Algebra",
      "Quantitative Aptitude - Geometry",
      "Quantitative Aptitude - Mensuration",
      "Quantitative Aptitude - Data Interpretation",
      "Logical Reasoning - Series",
      "Logical Reasoning - Analogy",
      "Logical Reasoning - Classification",
      "Logical Reasoning - Coding-Decoding",
      "Logical Reasoning - Blood Relations",
      "Logical Reasoning - Direction Sense",
      "Logical Reasoning - Input Output",
      "Logical Reasoning - Decision Making",
      "Logical Reasoning - Syllogism",
      "Logical Reasoning - Statement and Assumption",
      "Logical Reasoning - Statement and Conclusion",
      "Logical Reasoning - Cause and Effect",
      "Logical Reasoning - Assertion and Reasoning",
      "Logical Reasoning - Course of Action",
      "Logical Reasoning - Statement and Course of Action",
      "Logical Reasoning - Incomplete Statement",
      "Logical Reasoning - Verbal Reasoning",
      "Logical Reasoning - Non-Verbal Reasoning",
      "General Knowledge - Current Affairs",
      "General Knowledge - Static GK",
      "General Knowledge - History",
      "General Knowledge - Geography",
      "General Knowledge - Economics",
      "General Knowledge - Polity",
      "General Knowledge - Science",
      "Computer Knowledge - Basics",
      "Computer Knowledge - Operating Systems",
      "Computer Knowledge - Networking",
      "Computer Knowledge - MS Office",
      "Mock Tests - English",
      "Mock Tests - Quantitative",
      "Mock Tests - Logical Reasoning",
      "Mock Tests - General Knowledge",
      "Mock Tests - Computer Knowledge",
      "Full Length Mock Tests",
    ],
    tools: [
      "English Language Books",
      "Quantitative Aptitude Books",
      "Logical Reasoning Books",
      "General Knowledge Books",
      "Computer Knowledge Books",
      "Mock Test Platform",
    ],
  },

  // Programming Languages
  {
    id: "c-programming",
    title: "C Programming Fundamentals",
    description: "Master the fundamentals of C programming including pointers, memory management, and data structures.",
    category: "Programming Languages",
    difficulty: "Beginner" as const,
    duration: "6 weeks",
    totalSteps: 18,
    completedSteps: 0,
    enrolledUsers: 1876,
    isEnrolled: false,
    progress: 0,
    steps: [
      "C Syntax",
      "Variables and Data Types",
      "Control Structures",
      "Functions",
      "Pointers",
      "Memory Management",
      "Data Structures - Arrays",
      "Data Structures - Linked Lists",
      "Data Structures - Stacks",
      "Data Structures - Queues",
      "Data Structures - Trees",
      "Data Structures - Graphs",
      "File Handling",
      "Exception Handling",
      "Preprocessor Directives",
      "Standard Library",
      "Debugging Techniques",
      "Optimization Strategies",
      "Building a Complete Project",
    ],
    tools: ["C Compiler", "Code Editor", "Debugger", "Version Control", "Mock Test Platform"],
  },
  {
    id: "cpp-programming",
    title: "C++ Programming Mastery",
    description: "Advanced C++ programming covering OOP concepts, STL, templates, and modern C++ features.",
    category: "Programming Languages",
    difficulty: "Intermediate" as const,
    duration: "8 weeks",
    totalSteps: 22,
    completedSteps: 0,
    enrolledUsers: 1654,
    isEnrolled: false,
    progress: 0,
    steps: [
      "C++ Syntax",
      "Variables and Data Types",
      "Control Structures",
      "Functions",
      "Classes and Objects",
      "Inheritance",
      "Polymorphism",
      "Abstraction",
      "Encapsulation",
      "Templates",
      "STL - Containers",
      "STL - Algorithms",
      "STL - Iterators",
      "Exception Handling",
      "File Handling",
      "Memory Management",
      "Concurrency",
      "Multithreading",
      "Advanced Features",
      "Building a Complete Project",
    ],
    tools: ["C++ Compiler", "Code Editor", "Debugger", "Version Control", "Mock Test Platform"],
  },
  {
    id: "go-programming",
    title: "Go Programming Complete Guide",
    description:
      "Learn Go programming from basics to advanced concepts including concurrency, web development, and microservices.",
    category: "Programming Languages",
    difficulty: "Intermediate" as const,
    duration: "7 weeks",
    totalSteps: 20,
    completedSteps: 0,
    enrolledUsers: 987,
    isEnrolled: false,
    progress: 0,
    steps: [
      "Go Syntax",
      "Variables and Data Types",
      "Control Structures",
      "Functions",
      "Concurrency",
      "Channels",
      "Goroutines",
      "Error Handling",
      "Packages and Modules",
      "Interfaces",
      "Reflection",
      "Web Development - HTTP",
      "Web Development - RESTful APIs",
      "Microservices Architecture",
      "Testing with Go",
      "Building a Complete Project",
    ],
    tools: ["Go Compiler", "Code Editor", "Debugger", "Version Control", "Mock Test Platform"],
  },
  {
    id: "java-complete",
    title: "Java Complete Course",
    description:
      "Comprehensive Java programming course covering core concepts, OOP, collections, and enterprise development.",
    category: "Programming Languages",
    difficulty: "Beginner" as const,
    duration: "10 weeks",
    totalSteps: 28,
    completedSteps: 0,
    enrolledUsers: 2543,
    isEnrolled: false,
    progress: 0,
    steps: [
      "Java Syntax",
      "Variables and Data Types",
      "Control Structures",
      "Functions",
      "Classes and Objects",
      "Inheritance",
      "Polymorphism",
      "Abstraction",
      "Encapsulation",
      "Collections Framework",
      "Exception Handling",
      "File Handling",
      "Multithreading",
      "Java 8 Features",
      "Design Patterns",
      "Testing with JUnit",
      "Maven Build Tool",
      "Spring Framework",
      "Spring Boot",
      "RESTful Web Services",
      "Microservices Architecture",
      "Final Enterprise Project",
    ],
    tools: ["Java Development Kit", "Integrated Development Environment", "Version Control", "Mock Test Platform"],
  },
  {
    id: "javascript-mastery",
    title: "JavaScript Mastery",
    description:
      "Complete JavaScript course from basics to advanced topics including ES6+, async programming, and frameworks.",
    category: "Programming Languages",
    difficulty: "Beginner" as const,
    duration: "8 weeks",
    totalSteps: 24,
    completedSteps: 0,
    enrolledUsers: 3456,
    isEnrolled: false,
    progress: 0,
    steps: [
      "JavaScript Fundamentals - Variables & Data Types",
      "JavaScript Fundamentals - Operators",
      "JavaScript Fundamentals - Control Structures",
      "Functions and Scope",
      "Objects and Arrays",
      "DOM Manipulation",
      "Event Handling",
      "Error Handling",
      "ES6+ Features - Let, Const, Arrow Functions",
      "ES6+ Features - Template Literals",
      "ES6+ Features - Destructuring",
      "ES6+ Features - Modules",
      "Asynchronous JavaScript - Callbacks",
      "Asynchronous JavaScript - Promises",
      "Asynchronous JavaScript - Async/Await",
      "Fetch API and AJAX",
      "Local Storage and Session Storage",
      "Regular Expressions",
      "Object-Oriented Programming",
      "Functional Programming Concepts",
      "JavaScript Design Patterns",
      "Testing with Jest",
      "Node.js Basics",
      "Building a Complete Project",
    ],
    tools: ["JavaScript", "Node.js", "npm", "Webpack", "Babel", "Jest", "ESLint", "VS Code"],
  },
  {
    id: "kotlin-development",
    title: "Kotlin Development",
    description:
      "Learn Kotlin programming for Android development and server-side applications with modern language features.",
    category: "Programming Languages",
    difficulty: "Intermediate" as const,
    duration: "6 weeks",
    totalSteps: 18,
    completedSteps: 0,
    enrolledUsers: 876,
    isEnrolled: false,
    progress: 0,
    steps: [
      "Kotlin Syntax",
      "Variables and Data Types",
      "Control Structures",
      "Functions",
      "Classes and Objects",
      "Inheritance",
      "Polymorphism",
      "Abstraction",
      "Encapsulation",
      "Coroutines",
      "Null Safety",
      "Extensions",
      "Higher-Order Functions",
      "Lambda Expressions",
      "Android Development Basics",
      "Android UI Components",
      "Android Architecture Components",
      "Building Android Apps",
      "Server-Side Development",
      "Testing with JUnit",
      "Final Project Development",
    ],
    tools: ["Kotlin Compiler", "Android Studio", "Version Control", "Mock Test Platform"],
  },
  {
    id: "php-web-development",
    title: "PHP Web Development",
    description:
      "Master PHP programming for web development including frameworks, databases, and modern PHP practices.",
    category: "Programming Languages",
    difficulty: "Beginner" as const,
    duration: "7 weeks",
    totalSteps: 21,
    completedSteps: 0,
    enrolledUsers: 1234,
    isEnrolled: false,
    progress: 0,
    steps: [
      "PHP Syntax",
      "Variables and Data Types",
      "Control Structures",
      "Functions",
      "Object-Oriented Programming",
      "File Handling",
      "Exception Handling",
      "Regular Expressions",
      "Web Development Basics",
      "PHP Frameworks - Laravel",
      "PHP Frameworks - Symfony",
      "Database Integration - MySQL",
      "Database Integration - PostgreSQL",
      "API Development",
      "Security Practices",
      "Testing with PHPUnit",
      "Deployment Strategies",
      "Building a Complete Project",
    ],
    tools: [
      "PHP",
      "Composer",
      "MySQL",
      "PostgreSQL",
      "Laravel",
      "Symfony",
      "PHPUnit",
      "Version Control",
      "Mock Test Platform",
    ],
  },
  {
    id: "python-complete",
    title: "Python Complete Course",
    description: "Comprehensive Python programming covering basics, data science, web development, and automation.",
    category: "Programming Languages",
    difficulty: "Beginner" as const,
    duration: "9 weeks",
    totalSteps: 26,
    completedSteps: 0,
    enrolledUsers: 4321,
    isEnrolled: false,
    progress: 0,
    steps: [
      "Python Basics - Syntax and Variables",
      "Python Basics - Data Types",
      "Python Basics - Control Flow",
      "Functions and Modules",
      "Object-Oriented Programming",
      "File Handling",
      "Exception Handling",
      "Regular Expressions",
      "Data Structures - Lists, Tuples, Sets",
      "Data Structures - Dictionaries",
      "Libraries - NumPy for Numerical Computing",
      "Libraries - Pandas for Data Analysis",
      "Libraries - Matplotlib for Visualization",
      "Web Development - Flask Framework",
      "Web Development - Django Framework",
      "Database Integration - SQLite",
      "Database Integration - PostgreSQL",
      "API Development with FastAPI",
      "Web Scraping with BeautifulSoup",
      "Automation with Python",
      "Testing with pytest",
      "Virtual Environments",
      "Package Management with pip",
      "Deployment Strategies",
      "Machine Learning Basics",
      "Final Project Development",
    ],
    tools: [
      "Python",
      "pip",
      "virtualenv",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Flask",
      "Django",
      "FastAPI",
      "pytest",
      "Jupyter",
    ],
  },
  {
    id: "r-data-science",
    title: "R for Data Science",
    description: "Learn R programming for statistical analysis, data visualization, and machine learning applications.",
    category: "Programming Languages",
    difficulty: "Intermediate" as const,
    duration: "8 weeks",
    totalSteps: 22,
    completedSteps: 0,
    enrolledUsers: 765,
    isEnrolled: false,
    progress: 0,
    steps: [
      "R Syntax",
      "Variables and Data Types",
      "Control Structures",
      "Functions",
      "Data Frames",
      "Lists",
      "Factors",
      "Data Manipulation with dplyr",
      "Data Visualization with ggplot2",
      "Statistical Analysis",
      "Machine Learning Basics",
      "Regression Analysis",
      "Classification Algorithms",
      "Clustering Techniques",
      "Time Series Analysis",
      "Building Data Science Projects",
      "Testing with R",
      "Deployment Strategies",
      "Final Project Implementation",
    ],
    tools: ["R", "RStudio", "dplyr", "ggplot2", "caret", "randomForest", "Version Control", "Mock Test Platform"],
  },
  {
    id: "ruby-programming",
    title: "Ruby Programming",
    description: "Master Ruby programming language including Rails framework for rapid web application development.",
    category: "Programming Languages",
    difficulty: "Intermediate" as const,
    duration: "7 weeks",
    totalSteps: 20,
    completedSteps: 0,
    enrolledUsers: 543,
    isEnrolled: false,
    progress: 0,
    steps: [
      "Ruby Syntax",
      "Variables and Data Types",
      "Control Structures",
      "Functions",
      "Classes and Objects",
      "Inheritance",
      "Polymorphism",
      "Abstraction",
      "Encapsulation",
      "Modules",
      "Metaprogramming",
      "Ruby on Rails Basics",
      "Routing in Rails",
      "ActiveRecord ORM",
      "Views and Templates",
      "Controllers",
      "Testing with RSpec",
      "Deployment Strategies",
      "Building a Complete Project",
    ],
    tools: ["Ruby", "Ruby on Rails", "RSpec", "Version Control", "Mock Test Platform"],
  },
  {
    id: "rust-systems",
    title: "Rust Systems Programming",
    description: "Learn Rust programming for systems programming with memory safety, concurrency, and performance.",
    category: "Programming Languages",
    difficulty: "Advanced" as const,
    duration: "10 weeks",
    totalSteps: 28,
    completedSteps: 0,
    enrolledUsers: 432,
    isEnrolled: false,
    progress: 0,
    steps: [
      "Rust Syntax",
      "Variables and Data Types",
      "Control Structures",
      "Functions",
      "Ownership and Borrowing",
      "Lifetimes",
      "Traits",
      "Generics",
      "Concurrency",
      "Asynchronous Programming",
      "Error Handling",
      "Memory Safety",
      "Performance Optimization",
      "System Calls",
      "Operating System Development",
      "Building Systems Software",
      "Testing with Rust",
      "Deployment Strategies",
      "Final Project Implementation",
    ],
    tools: ["Rust Compiler", "Code Editor", "Debugger", "Version Control", "Mock Test Platform"],
  },
]

const categories = [
  "All",
  "Competitive Exams",
  "Programming Languages",
  "Frontend",
  "Backend",
  "Programming",
  "Design",
  "Computer Science",
]
const difficulties = ["All", "Beginner", "Intermediate", "Advanced"]

export default function RoadmapsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedDifficulty, setSelectedDifficulty] = useState("All")
  const [showEnrolledOnly, setShowEnrolledOnly] = useState(false)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [customRoadmaps, setCustomRoadmaps] = useState<any[]>([])
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const loadCustomRoadmaps = () => {
      const saved = localStorage.getItem("customRoadmaps")
      if (saved) {
        setCustomRoadmaps(JSON.parse(saved))
      }
    }
    loadCustomRoadmaps()
  }, [refreshKey])

  const handleRoadmapCreated = () => {
    setRefreshKey((prev) => prev + 1)
  }

  const deleteCustomRoadmap = (roadmapId: string) => {
    const updatedRoadmaps = customRoadmaps.filter((roadmap) => roadmap.id !== roadmapId)
    setCustomRoadmaps(updatedRoadmaps)
    localStorage.setItem("customRoadmaps", JSON.stringify(updatedRoadmaps))
    setRefreshKey((prev) => prev + 1)
  }

  const allRoadmaps = [...roadmaps, ...customRoadmaps]

  const filteredRoadmaps = allRoadmaps.filter((roadmap) => {
    const matchesSearch =
      roadmap.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      roadmap.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || roadmap.category === selectedCategory
    const matchesDifficulty = selectedDifficulty === "All" || roadmap.difficulty === selectedDifficulty
    const matchesEnrollment = !showEnrolledOnly || roadmap.isEnrolled

    return matchesSearch && matchesCategory && matchesDifficulty && matchesEnrollment
  })

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-black font-montserrat text-foreground">Learning Roadmaps</h1>
          <p className="text-muted-foreground font-open-sans">
            Choose your learning path and track your progress through structured courses.
          </p>
        </div>
        <Button className="font-montserrat font-semibold" onClick={() => setShowCreateModal(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Create Roadmap
        </Button>
      </div>

      {/* Filters */}
      <div className="space-y-4">
        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search roadmaps..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 font-open-sans"
          />
        </div>

        {/* Filter Tags */}
        <div className="flex flex-wrap gap-4">
          {/* Categories */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium font-open-sans text-muted-foreground">Category:</span>
            <div className="flex gap-1">
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  className="cursor-pointer font-open-sans"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>

          {/* Difficulty */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium font-open-sans text-muted-foreground">Difficulty:</span>
            <div className="flex gap-1">
              {difficulties.map((difficulty) => (
                <Badge
                  key={difficulty}
                  variant={selectedDifficulty === difficulty ? "default" : "outline"}
                  className="cursor-pointer font-open-sans"
                  onClick={() => setSelectedDifficulty(difficulty)}
                >
                  {difficulty}
                </Badge>
              ))}
            </div>
          </div>

          {/* Enrolled Only */}
          <Badge
            variant={showEnrolledOnly ? "default" : "outline"}
            className="cursor-pointer font-open-sans"
            onClick={() => setShowEnrolledOnly(!showEnrolledOnly)}
          >
            My Roadmaps Only
          </Badge>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground font-open-sans">
          Showing {filteredRoadmaps.length} of {allRoadmaps.length} roadmaps
          {customRoadmaps.length > 0 && <span className="ml-2 text-primary">({customRoadmaps.length} custom)</span>}
        </p>
      </div>

      {/* Roadmaps Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredRoadmaps.map((roadmap) => (
          <RoadmapCard
            key={roadmap.id}
            {...roadmap}
            onDelete={roadmap.isCustom ? () => deleteCustomRoadmap(roadmap.id) : undefined}
          />
        ))}
      </div>

      {filteredRoadmaps.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground font-open-sans">No roadmaps found matching your criteria.</p>
          <Button
            variant="outline"
            className="mt-4 font-montserrat bg-transparent"
            onClick={() => {
              setSearchQuery("")
              setSelectedCategory("All")
              setSelectedDifficulty("All")
              setShowEnrolledOnly(false)
            }}
          >
            Clear Filters
          </Button>
        </div>
      )}

      {/* Create Roadmap Modal */}
      <CreateRoadmapModal
        open={showCreateModal}
        onOpenChange={setShowCreateModal}
        onRoadmapCreated={handleRoadmapCreated}
      />
    </div>
  )
}
