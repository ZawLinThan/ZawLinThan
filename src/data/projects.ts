import myCloudSignIn from "../assets/myCloud/sign_in.png";
import myCloudSignUp from "../assets/myCloud/sign_up.png";
import myCloudDashboard from "../assets/myCloud/dashboard_page.png";
import myCloudFolders from "../assets/myCloud/folders_page.png";
import myCloudPlan from "../assets/myCloud/plan_purchase.png";

import bondSignIn from '../assets/bond/sign_in.png'
import bondSignUp from "../assets/bond/sign_up.png"
import bondHomePage from "../assets/bond/home_page.png"
import bondExplorePage from '../assets/bond/explore_page.png'
import bondBondsPage from '../assets/bond/bonds_page.png'
import bondNotificationPage from '../assets/bond/notifications_page.png'
import bondProfilePage from '../assets/bond/profile_page.png'
import bondMobileView from "../assets/bond/mobile_view.png"

import landingPage from "../assets/xplain-it/landing_page.png"

import folioOverview from "../assets/folio/overviewPage.png";
import folioSignIn from "../assets/folio/sign_in.jpg";
import folioSignUp from "../assets/folio/sign_up.png";
import folioCourses from "../assets/folio/coursesPage.png";
import folioDocuments from "../assets/folio/documentsPage.png";
import folioChat from "../assets/folio/chatPage.png";
import folioTests from "../assets/folio/testsPage.png";
import folioFlashcards from "../assets/folio/flashcardsPage.png";
import folioTimer from "../assets/folio/timerPage.png";

import type { ProjectStatus } from "../components/StatusBadge";

export interface Project {
  slug: string;
  title: string;
  category: string;
  date: string;
  status: ProjectStatus
  summary: string;
  description: string;
  highlights: string[];
  stack: string[];
  screenshots: { src: string; alt: string; caption?: string }[];
  video?: { embedUrl: string; url: string; title: string };
  websiteUrl: string | null;
  githubUrl: string[];
}

// Import screenshots from src/assets above and use the imported variable as src.
// Files in public can instead use a root-relative URL such as /screenshots/example.png.
export const projects: Project[] = [
  {
    slug: "fieldwork",
    title: "FieldWork - AI Research Agent",
    category: "AI / Automation",
    date: "In progress",
    status: "In progress",
    summary:
      "From a research question to an evidence-based report with citations.",
    description:
      "Building an AI agent that generates research plans, searches the web, evaluates sources, and synthesizes findings into cited reports. The asynchronous planning and search pipeline uses Redis and BullMQ to coordinate work.",
    highlights: [
      "Engineered a pipeline that revises queries as research develops.",
      "Evaluates evidence quality before synthesizing findings.",
      "Launches follow-up searches to close coverage gaps.",
    ],
    stack: [
      "TypeScript",
      "React",
      "Express",
      "Supabase",
      "Redis",
      "BullMQ",
      "Exa",
      "PostgreSQL",
    ],
    screenshots: [],
    websiteUrl: null,
    githubUrl: [],
  },
  {
    slug: "waddleworks",
    title: "WaddleWorks",
    category: "Algorithms",
    date: "November 2026",
    status: "Done",
    summary:
      "A Java city planning simulation for road networks and electrical grids.",
    description:
      "For my CS 1332 project at Georgia Tech, I modeled a city with two weighted graphs. Roads connect intersections and carry travel times. Wires connect buildings and carry lengths. Each building links to its closest road intersection, so the planner can route between buildings without treating wires as roads.",
    highlights: [
      "I used Union-Find to update the neighborhood count as new roads joined previously separate components.",
      "I used breadth-first search for the fewest road segments and a modified Dijkstra search for travel time. The priority queue ranks routes by how many intersections of the selected types they cross, then by total time.",
      "I ran Dijkstra’s algorithm from each candidate power site and chose the one with the smallest sum of wire distances to all buildings.",
      "I used Kruskal’s algorithm to retain a minimum spanning tree and calculated the fraction of wiring removed.",
    ],
    stack: ["Java", "Graphs", "Dijkstra's algorithm", "Disjoint Set", "Minimum Spanning Tree"],
    screenshots: [],
    websiteUrl: null,
    githubUrl: [],
  },
  {
    slug: "folio",
    title: "Folio - RAG Study Assistant",
    category: "AI / Team project",
    date: "November 2026",
    status: "Done",
    summary:
      "A centralized study assistant that generates context-aware explanations, practice tests, and flashcards from user-uploaded course materials.",
    description:
      "Led a 6-member team and built a full-stack retrieval-augmented generation study assistant as a Product Manager. \
      It generates context-aware explanations, practice tests, and flashcards from user-uploaded course materials.",
    highlights: [
      "Developed asynchronous document processing and retrieval pipeline using Redis.",
      "Support semantic search across course materials.",
      "Generate context-aware explanations, practice tests, and flashcards.",
    ],
    stack: [
      "TypeScript",
      "React",
      "Express",
      "Supabase",
      "Redis",
      "BullMQ",
      "PostgreSQL",
      "Cloudflare R2",
      "Sentry"
    ],
    screenshots: [
      { src: folioSignIn, alt: "Folio sign-in page", caption: "Sign in" },
      { src: folioSignUp, alt: "Folio sign-up page", caption: "Create an account" },
      { src: folioOverview, alt: "RAG Study Assistant overview page", caption: "Overview" },
      { src: folioCourses, alt: "Folio courses workspace", caption: "Courses" },
      { src: folioDocuments, alt: "Folio documents page", caption: "Documents" },
      { src: folioChat, alt: "Folio chat page", caption: "Chat" },
      { src: folioTests, alt: "Folio tests page", caption: "Practice tests" },
      { src: folioFlashcards, alt: "Folio flashcards page", caption: "Flashcards" },
      { src: folioTimer, alt: "Folio timer page", caption: "Study timer" },
    ],
    websiteUrl: "https://folio-frontend-tau.vercel.app/",
    githubUrl: ["https://github.com/ZawLinThan/folio_frontend", "https://github.com/ZawLinThan/folio_backend"],
  },
  {
    slug: "xplain-it",
    title: "Xplain-it  |  HackATL",
    category: "AI / Full stack",
    date: "October 2026",
    status: "Done",
    summary:
      "An AI-powered oral assessment platform that helps students demonstrate their understanding of submitted code.\
      \nPlaced 4th out of ~60 teams and received Honorable Mention.",
    description:
      "Built a full-stack platform that generates oral questions from submitted assignments, transcribes spoken answers, and provides rubric-based grading. Instructors review feedback, gaze-tracking events, and speaker consistency signals through a dedicated dashboard.",
    highlights: [
      "Integrated Groq LLMs, Whisper transcription, and ElevenLabs text-to-speech.",
      "Implemented browser-local gaze tracking with MediaPipe and optional speaker consistency checks using SpeechBrain.",
      "Validated AI responses with Pydantic and reduced redundant API calls through caching and batched grading.",
    ],
    stack: [
      "TypeScript",
      "React",
      "Vite",
      "Python",
      "FastAPI",
      "Pydantic",
      "SQLite",
      "Groq",
      "Whisper",
      "ElevenLabs",
      "MediaPipe",
      "SpeechBrain",
      "PyTorch",
    ],
    screenshots: [
      { src: landingPage, alt: "Xplain-it landing page", caption: "Landing Page" }
    ],
    video: {
      embedUrl:
        "https://drive.google.com/file/d/15ucpexZ5-55kvPLjl3iuzoVugleMOF8_/preview",
      url: "https://drive.google.com/file/d/15ucpexZ5-55kvPLjl3iuzoVugleMOF8_/view",
      title: "Xplain-it demo video",
    },
    websiteUrl: null,
    githubUrl: ["https://github.com/ZawLinThan/Xplain-it-HackATL"],
  },
  {
    slug: "bond",
    title: "Bond",
    category: "Full stack",
    date: "July 2026",
    status: "Done",
    summary:
      "A social platform with real-time messaging and graph-based friend suggestions.",
    description:
      "Built a social media platform with real-time messaging and responsive UI state management using TanStack Query and Zustand. Friend recommendations explore connections in the follow graph.",
    highlights: [
      "Designed friend suggestions using two-hop breadth-first search.",
      "Implemented real-time messaging with Socket.io.",
      "Built a presigned-URL upload flow for direct image uploads to Cloudflare R2.",
    ],
    stack: [
      "TypeScript",
      "React",
      "Express",
      "PostgreSQL",
      "Socket.io",
      "JWT",
      "TanStack Query",
      "Zustand",
      "Cloudflare R2",
    ],
    screenshots: [
      { src: bondSignIn, alt: "Bond sign-in page", caption: "Sign in" },
      { src: bondSignUp, alt: "Bond sign-up page", caption: "Create an account" },
      { src: bondHomePage, alt: "Bond home page", caption: "Home" },
      { src: bondExplorePage, alt: "Bond explore page", caption: "Explore" },
      { src: bondBondsPage, alt: "Bond connections page", caption: "Bonds" },
      { src: bondNotificationPage, alt: "Bond notifications page", caption: "Notifications" },
      { src: bondProfilePage, alt: "Bond profile page", caption: "Profile" },
      { src: bondMobileView, alt: "Bond mobile view", caption: "Mobile View" },
    ],
    websiteUrl: "https://bond-k7wq.onrender.com",
    githubUrl: ["https://github.com/ZawLinThan/Bond"],
  },
  {
    slug: "mycloud",
    title: "myCloud",
    category: "Full stack",
    date: "May 2026",
    status: "Done",
    summary: "Subscription-based cloud storage with direct file uploads.",
    description:
      "Built a cloud storage application using Firebase Auth and Firestore for user management, Cloudflare R2 for file storage, and Stripe for subscriptions.",
    highlights: [
      "Integrated Firebase authentication and user management.",
      "Used presigned URLs for uploads directly to Cloudflare R2.",
      "Integrated Stripe for subscription-based storage.",
    ],
    stack: [
      "TypeScript",
      "React",
      "Next.js",
      "Firebase",
      "Firestore",
      "Stripe",
      "Cloudflare R2",
    ],
    screenshots: [
      {
        src: myCloudSignIn,
        alt: "myCloud sign-in page with email, password, and Google sign-in options",
        caption: "Sign in",
      },
      { src: myCloudSignUp, alt: "myCloud sign-up page", caption: "Create an account" },
      { src: myCloudDashboard, alt: "myCloud dashboard page", caption: "Dashboard" },
      { src: myCloudFolders, alt: "myCloud folder page", caption: "Folders" },
      { src: myCloudPlan, alt: "myCloud plan purchase page", caption: "Choose a storage plan" },
    ],
    websiteUrl: "https://mycloud-nine.vercel.app/",
    githubUrl: ["https://github.com/ZawLinThan/myCloud"],
  },
  {
    slug: "salary-prediction-model",
    title: "Salary Prediction Model",
    category: "Machine learning",
    date: "March 2026",
    status: "Done",
    summary:
      "An end-to-end machine learning pipeline for predicting job salaries.",
    description:
      "Built a salary prediction pipeline using Kaggle data, geographic clustering, and structured feature preprocessing. Evaluated linear regression and random forest models with cross-validation.",
    highlights: [
      "Used KMeans for geographic clustering.",
      "Preprocessed data with a scikit-learn ColumnTransformer.",
      "Evaluated models using 10-fold cross-validated RMSE.",
    ],
    stack: ["Python", "Jupyter", "scikit-learn", "pandas", "numpy"],
    screenshots: [],
    websiteUrl: null,
    githubUrl: [],
  },
  {
    slug: "cryptocurrency-portfolio",
    title: "Cryptocurrency Portfolio Management",
    category: "Algorithms",
    date: "October 2025",
    status: "Done",
    summary: "A digital wallet management system",
    description:
      "Designed and implemented a wallet management system supporting balance tracking, multi-asset holdings, and real-time portfolio updates.",
    highlights: [
      "Developed buy and sell transaction logic with validation",
      "Dynamic balance updates",
      "Built a transaction history module with singly linked list",
    ],
    stack: ["C", "Singly Linked List", "Data Structures", "Pointers"],
    screenshots: [],
    websiteUrl: null,
    githubUrl: [],
  },
  {
    slug: "modified-pomodoro-timer",
    title: "AI-Backed Custom Pomodoro Timer",
    category: "Full Stack / Hardware",
    date: "May 2025",
    status: "Done",
    summary:
      "A custom pomodoro productivity that monitors user focus and break intervals using AI backend.",
    description:
      "Collaborated on a team of 4 and built an AI-driven backend using Gemini API to analyze usage patterms and deliver personalized productivity insights.",
    highlights: [
      "Built an AI backend that tracks user's activity using React and Javascript",
      "Worked on hardware-software integrations for real-time motion tracking and feedback",
    ],
    stack: [
      "React",
      "HTML",
      "Python",
      "C++",
      "IMU 9DOF Sensor",
      "ESP32 Microcontroller",
    ],
    screenshots: [],
    websiteUrl: null,
    githubUrl: [],
  },
  {
    slug: "navigation-system",
    title: "Navigation System",
    category: "Algorithms",
    date: "March 2025",
    status: "Done",
    summary:
      "Finding the shortest route between two points with graph algorithms.",
    description:
      "Built a C++ program to calculate the shortest route between two points using Dijkstra’s algorithm and prototyped an A* implementation.",
    highlights: [
      "Implemented shortest-path calculation with Dijkstra’s algorithm.",
      "Prototyped A* for heuristic-based route finding.",
    ],
    stack: ["C++", "Dijkstra’s algorithm", "A*", "Data Structures", "Pointers"],
    screenshots: [],
    websiteUrl: null,
    githubUrl: [],
  },
  {
    slug: "six-degrees-of-separation",
    title: "6 Degrees of Separation",
    category: "Algorithms",
    date: "December 2024",
    status: "Done",
    summary:
      "Exploring connections in the IMDb dataset with breadth-first search.",
    description:
      "Implemented breadth-first search on the IMDb dataset to demonstrate the six degrees of separation concept. The C++ implementation uses graphs, hash maps, and vectors.",
    highlights: [
      "Traversed connections using breadth-first search.",
      "Represented and searched the dataset using graphs, hash maps, and vectors.",
    ],
    stack: ["C++", "Breadth-first search", "Graphs", "Hash maps", "Pointers"],
    screenshots: [],
    websiteUrl: null,
    githubUrl: [],
  },
  {
    slug: "movie-player",
    title: "Movie Player with Doubly Linked List",
    category: "Algorithms",
    date: "November 2024",
    status: "Done",
    summary: "A movie player with C++",
    description:
      "Designed a reel-to-reel style movie player supporting play, pause, rewind, delete, and copy features.",
    highlights: [
      "Implemented a custom doubly linked list",
      "Implemented C++ operator overloading",
    ],
    stack: [
      "C++",
      "Customized Doubly Linked List",
      "Data Structures",
      "Pointers",
    ],
    screenshots: [],
    websiteUrl: null,
    githubUrl: [],
  },
];
