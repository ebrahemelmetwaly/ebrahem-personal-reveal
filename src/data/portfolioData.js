import fitgymImage from "../assets/projects/fitgym.jpg";
import libraryImage from "../assets/projects/library.jpg";
import shopeaseImage from "../assets/projects/shopease.jpg";
import taskflowImage from "../assets/projects/taskflow.jpg";
import solangImage from "../assets/projects/solang.jpg";

export const profile = {
  name: "Ebrahem Elmetwaly",
  role: "Frontend Developer · React.js",
  github: "https://github.com/ebrahemelmetwaly",
  linkedin: "https://www.linkedin.com/in/ebrahem-elmetwaly",
  portfolio: "https://ebrahemelmetwaly.github.io/ebrahem-portfolio/",
};

export const stats = [
  { value: "5", label: "Featured projects" },
  { value: "48", label: "Exercises in FitGym" },
  { value: "14+", label: "Tools & technologies" },
  { value: "2", label: "Platforms — Web & Android" },
];

export const projects = [
  {
    title: "FitGym",
    meta: "Mobile · Featured",
    image: fitgymImage,
    alt: "FitGym project artwork",
    description:
      "A complete gym training app with 48 exercises, training plans, and workout tracking for sets, reps, and weights.",
    tools: ["Kotlin", "Jetpack Compose"],
    link: "https://github.com/ebrahemelmetwaly/FitGym",
    linkLabel: "Open project ↗",
  },
  {
    title: "Library Management",
    meta: "Web · Full-stack",
    image: libraryImage,
    alt: "Library Management project artwork",
    description:
      "A library platform with registration and login, book browsing and search, categories, favorites, ratings, and PDF reading.",
    tools: ["JavaScript", "Node.js", "Express", "SQL Server"],
    link: "https://github.com/ebrahemelmetwaly/Library-Management",
    linkLabel: "Open project ↗",
  },
  {
    title: "ShopEase Store",
    meta: "Web · Live",
    image: shopeaseImage,
    alt: "ShopEase project artwork",
    description:
      "A lively e-commerce store with real product photos, search, filters, wishlist, and a cart saved in the browser.",
    tools: ["React.js", "JavaScript", "CSS3"],
    link: "https://ebrahemelmetwaly.github.io/shop-ease/",
    linkLabel: "Open live site ↗",
  },
  {
    title: "TaskFlow",
    meta: "Web · Live",
    image: taskflowImage,
    alt: "TaskFlow project artwork",
    description:
      "A fully Arabic RTL task manager with categories, priorities, due dates, filters, and an animated progress ring.",
    tools: ["React.js", "JavaScript", "CSS3"],
    link: "https://ebrahemelmetwaly.github.io/task-flow/",
    linkLabel: "Open live site ↗",
  },
  {
    title: "Hyperledger Solang",
    meta: "Open source · Community",
    image: solangImage,
    alt: "Hyperledger Solang project artwork",
    description:
      "Contributing to the Solang compiler project: fixing issues, adding tests, and improving documentation through pull requests.",
    tools: ["Git", "GitHub", "Testing"],
    link: "https://github.com/ebrahemelmetwaly",
    linkLabel: "View GitHub ↗",
  },
];

export const services = [
  {
    title: "Web Interfaces",
    description:
      "Responsive, clean web pages and interfaces built with React.js, HTML, and CSS.",
  },
  {
    title: "Android Apps",
    description:
      "Practical Android applications built with Kotlin and Jetpack Compose.",
  },
  {
    title: "APIs & Databases",
    description:
      "REST APIs with authentication and database integration for full-stack projects.",
  },
];

export const processSteps = [
  { title: "Understand", text: "I start by understanding the idea, the users, and what success looks like." },
  { title: "Design", text: "Simple layouts, comfortable colours, and a clear visual hierarchy." },
  { title: "Build", text: "Small, clean components that are easy to read and maintain." },
  { title: "Ship", text: "Test, polish, and publish — with a live link anyone can open." },
];

export const aboutText = [
  "Computer Science student at Misr Higher Institute for Commerce and Computers in Mansoura (MET), and a Frontend Developer trainee at the National Telecommunication Institute (NTI), specializing in React.js.",
  "I enjoy turning ideas into practical, user-friendly software: responsive web interfaces with React, Android applications with Kotlin and Jetpack Compose, and REST APIs with databases and authentication.",
  "I also contribute to open source, where I investigate issues, improve existing code, write tests, and collaborate with other developers through Git and GitHub.",
];

export const profileFacts = [
  ["Role", "Frontend Developer"],
  ["Focus", "React.js · Kotlin"],
  ["Training", "NTI — React.js"],
  ["Education", "Computer Science, MET"],
  ["Expected graduation", "2028"],
  ["Based in", "Egypt"],
];

export const skillGroups = [
  { title: "Frontend", skills: ["React.js", "JavaScript", "HTML5", "CSS3", "Responsive Design"] },
  { title: "Mobile", skills: ["Kotlin", "Jetpack Compose", "Android Studio"] },
  { title: "Backend & Tools", skills: ["Node.js", "Express", "REST APIs", "SQL", "Git", "GitHub"] },
];

export const journeySteps = [
  {
    title: "Computer Science at MET",
    text: "Studying Computer Science at Misr Higher Institute for Commerce and Computers in Mansoura, building strong fundamentals in programming and databases.",
  },
  {
    title: "Frontend training at NTI",
    text: "Training as a Frontend Developer at the National Telecommunication Institute, specializing in React.js and modern JavaScript.",
  },
  {
    title: "Building real products",
    text: "Shipped FitGym, a complete Android gym app, and a full-stack Library Management website with authentication and a database.",
  },
  {
    title: "Contributing to open source",
    text: "Working on the Hyperledger Solang compiler: investigating issues, writing tests, and collaborating through pull requests.",
  },
];
