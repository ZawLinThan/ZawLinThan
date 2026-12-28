import myCloudSignIn from "../assets/myCloud/sign_in.png";
import myCloudSignUp from "../assets/myCloud/sign_up.png";
import myCloudDashboard from "../assets/myCloud/dashboard_page.png";
import myCloudFolders from "../assets/myCloud/folders_page.png";
import myCloudPlan from "../assets/myCloud/plan_purchase.png";

import bondSignIn from "../assets/bond/sign_in.png";
import bondSignUp from "../assets/bond/sign_up.png";
import bondHomePage from "../assets/bond/home_page.png";
import bondExplorePage from "../assets/bond/explore_page.png";
import bondBondsPage from "../assets/bond/bonds_page.png";
import bondNotificationPage from "../assets/bond/notifications_page.png";
import bondProfilePage from "../assets/bond/profile_page.png";
import bondMobileView from "../assets/bond/mobile_view.png";

import landingPage from "../assets/xplain-it/landing_page.png";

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
  date?: string;
  award?: string[];
  workflow?: string[];
  focus?: string;
  review?: string;
  note?: string;
  group: "Featured" | "In development" | "More projects" | "Archive";
  status: ProjectStatus;
  summary: string;
  cardSummary?: string;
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
    slug: "folio",
    group: "Featured",
    title: "Folio",
    note: "Live demo down — Railway paused. Run it locally via the Frontend/Backend repos.",
    cardSummary:
      "An AI study assistant that turns lecture notes into answers, quizzes and flashcards.",
    category: "AI / Full Stack",
    date: "November 2026",
    status: "Completed",
    summary:
      "Students can ask questions about their lecture notes and turn the same material into practice tests and flashcards.",
    focus: "My role",
    description:
      "As project manager at GT WebDev, I led a six-person team and built the pipeline that processes course documents and retrieves relevant passages. The challenge was finding the right context when a student describes a concept differently from the lecture notes.",
    workflow: [
      "Upload notes",
      "Queue processing",
      "Index material",
      "Search by meaning",
      "Retrieve passages",
      "Generate study tools",
    ],
    highlights: [
      "I used BullMQ and Redis to queue document processing. This separates the upload request from the work of preparing a document for search.",
      "I used semantic search to retrieve passages by meaning. A student can ask a question without knowing the exact wording in the slides.",
      "The study assistant uses those passages as context for explanations, quiz questions and flashcards. The same retrieval step supports all three tasks.",
    ],
    review:
      "I’d test retrieval separately from answer quality. For a set of questions with known source passages, I’d check whether the search found the right notes before scoring the generated answers.",
    stack: [
      "TypeScript",
      "React",
      "Express",
      "Supabase",
      "Redis",
      "BullMQ",
      "PostgreSQL",
      "Cloudflare R2",
      "Sentry",
    ],
    screenshots: [
      { src: folioChat, alt: "Folio chat page", caption: "Chat" },
      { src: folioTests, alt: "Folio tests page", caption: "Practice tests" },
      {
        src: folioFlashcards,
        alt: "Folio flashcards page",
        caption: "Flashcards",
      },
      {
        src: folioDocuments,
        alt: "Folio documents page",
        caption: "Documents",
      },
      {
        src: folioOverview,
        alt: "RAG Study Assistant overview page",
        caption: "Overview",
      },
      { src: folioCourses, alt: "Folio courses workspace", caption: "Courses" },
      { src: folioTimer, alt: "Folio timer page", caption: "Study timer" },
      { src: folioSignIn, alt: "Folio sign-in page", caption: "Sign in" },
      {
        src: folioSignUp,
        alt: "Folio sign-up page",
        caption: "Create an account",
      },
    ],
    websiteUrl: "https://folio-frontend-tau.vercel.app/",
    githubUrl: [
      "https://github.com/ZawLinThan/folio_frontend",
      "https://github.com/ZawLinThan/folio_backend",
    ],
  },
  {
    slug: "xplain-it",
    group: "Featured",
    title: "Xplain-it",
    cardSummary:
      "Students explain their code aloud and get rubric-based feedback.",
    category: "AI / HackATL",
    date: "October 2026",
    status: "Completed",
    award: ["HackATL", "4th of ~60 teams", "Honorable Mention"],
    summary:
      "Students explain their own code aloud. Instructors review their answers alongside rubric-based feedback.",
    focus: "What I built",
    description:
      "I built a full-stack assessment flow that generates questions from a submitted assignment. I connected Groq language models, ElevenLabs speech synthesis and Whisper transcription so students can answer questions about their implementation in their own words.",
    highlights: [
      "I validated model responses with Pydantic so the application could check the structure of feedback before displaying it.",
      "I used caching to avoid repeat requests and batched grading to reduce the number of API calls.",
      "I ran gaze tracking in the browser with MediaPipe and added optional speaker consistency checks with SpeechBrain. Instructors can review these signals alongside the transcript.",
    ],
    review:
      "I’d compare the rubric feedback with independent instructor reviews, especially for correct answers that use an unexpected approach.",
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
      {
        src: landingPage,
        alt: "Xplain-it landing page",
        caption: "Landing Page",
      },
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
    slug: "waddleworks",
    group: "Featured",
    title: "WaddleWorks",
    focus: "Modeling a city",
    review:
      "I’d compare routes across more campus destinations to see where avoiding a single stairway adds the most walking time.",
    category: "Algorithms",
    date: "November 2026",
    status: "Completed",
    summary:
      "A Java city planning simulation for road networks and electrical grids.",
    description:
      "For my CS 1332 project at Georgia Tech, I modeled a city with two weighted graphs. Roads connect intersections and carry travel times. Wires connect buildings and carry lengths. Each building links to its closest road intersection, so the planner can route between buildings without treating wires as roads.",
    highlights: [
      "I used Union-Find to update the neighborhood count as new roads joined previously separate components.",
      "I used breadth-first search for the fewest road segments. For routes with preferences, I modified Dijkstra’s algorithm. The priority queue ranks routes by how many intersections of the selected types they cross, then by total time.",
      "I ran Dijkstra’s algorithm from each candidate power site and chose the one with the smallest sum of wire distances to all buildings.",
      "I used Kruskal’s algorithm to retain a minimum spanning tree and calculated the fraction of wiring removed.",
    ],
    stack: [
      "Java",
      "Graphs",
      "Dijkstra's algorithm",
      "Disjoint Set",
      "Minimum Spanning Tree",
    ],
    screenshots: [],
    websiteUrl: null,
    githubUrl: [],
  },
  {
    slug: "fieldwork",
    group: "In development",
    title: "FieldWork",
    category: "AI / Research automation",
    status: "In progress",
    summary:
      "An AI research agent that turns a question into a report with citations.",
    focus: "The research problem",
    description:
      "A first round of web searches can leave parts of a question unanswered. I’m building FieldWork to identify those gaps and revise its search plan before drafting a report.",
    workflow: [
      "Plan research",
      "Search the web",
      "Assess evidence",
      "Identify gaps",
      "Refine searches",
      "Write with citations",
    ],
    highlights: [
      "I use BullMQ and Redis to coordinate planning and search jobs asynchronously. The plan can change as the agent gathers evidence.",
      "The agent checks source quality and looks for gaps in coverage. Missing evidence triggers a follow-up search with a revised query.",
      "The final report connects findings to sources so readers can check the evidence behind a claim.",
    ],
    review:
      "I’d compare a single search pass with follow-up searches on the same questions, then check how many claims each report supports with a relevant citation.",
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
    slug: "daledb",
    group: "More projects",
    title: "DaleDB",
    category: "Data structures",
    date: "October 2026",
    status: "Completed",
    summary:
      "A partitioned record store built on a HashMap and AVL TreeMap I implemented from scratch.",
    description:
      "For CS 1332 at Georgia Tech, I built the map implementations first, then composed them into DaleDB, a database that partitions records by pond and orders them by timestamp — the same partition-key / sort-key shape as a NoSQL store. No Java Map implementations were allowed anywhere in the project.",
    highlights: [
      "I implemented a linear-probing HashMap with soft-delete flags so probing chains survive removals, resizing to 2n + 1 when the load factor passes 0.67.",
      "I refactored an AVL tree into a key-ordered TreeMap with rotations on insert and remove, range queries in O(log n + k), and an in-order iterator using O(log n) extra space.",
      "DaleDB maps each pond to its own TreeMap of timestamped records for O(log r) lookup, and pairs a doubly linked list with a HashMap so choosing the least-recently-used pond to evict is O(1).",
    ],
    stack: ["Java", "HashMap", "AVL Tree", "LRU Eviction", "NoSQL Design"],
    screenshots: [],
    websiteUrl: null,
    githubUrl: [],
  },
  {
    slug: "bond",
    group: "More projects",
    title: "Bond",
    category: "Full stack",
    date: "July 2026",
    status: "Completed",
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
      { src: bondHomePage, alt: "Bond home page", caption: "Home" },
      { src: bondExplorePage, alt: "Bond explore page", caption: "Explore" },
      { src: bondBondsPage, alt: "Bond connections page", caption: "Bonds" },
      {
        src: bondNotificationPage,
        alt: "Bond notifications page",
        caption: "Notifications",
      },
      { src: bondProfilePage, alt: "Bond profile page", caption: "Profile" },
      { src: bondMobileView, alt: "Bond mobile view", caption: "Mobile View" },
      { src: bondSignIn, alt: "Bond sign-in page", caption: "Sign in" },
      {
        src: bondSignUp,
        alt: "Bond sign-up page",
        caption: "Create an account",
      },
    ],
    websiteUrl: "https://bond-k7wq.onrender.com",
    githubUrl: ["https://github.com/ZawLinThan/Bond"],
  },
  {
    slug: "mycloud",
    group: "More projects",
    title: "myCloud",
    category: "Full stack",
    date: "May 2026",
    status: "Completed",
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
        src: myCloudDashboard,
        alt: "myCloud dashboard page",
        caption: "Dashboard",
      },
      { src: myCloudFolders, alt: "myCloud folder page", caption: "Folders" },
      {
        src: myCloudPlan,
        alt: "myCloud plan purchase page",
        caption: "Choose a storage plan",
      },
      {
        src: myCloudSignIn,
        alt: "myCloud sign-in page with email, password, and Google sign-in options",
        caption: "Sign in",
      },
      {
        src: myCloudSignUp,
        alt: "myCloud sign-up page",
        caption: "Create an account",
      },
    ],
    websiteUrl: "https://mycloud-nine.vercel.app/",
    githubUrl: ["https://github.com/ZawLinThan/myCloud"],
  },
  {
    slug: "salary-prediction-model",
    group: "More projects",
    title: "Salary Prediction Model",
    category: "Machine learning",
    date: "March 2026",
    status: "Completed",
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
    group: "Archive",
    title: "Cryptocurrency Portfolio Management",
    category: "Algorithms",
    date: "October 2025",
    status: "Completed",
    summary: "A digital wallet management system",
    description:
      "Designed and implemented a wallet management system supporting balance tracking, multi-asset holdings, and real-time portfolio updates.",
    highlights: [
      "Developed buy and sell transaction logic with validation",
      "Updated portfolio balances after each transaction.",
      "Built a transaction history module with singly linked list",
    ],
    stack: ["C", "Singly Linked List", "Data Structures", "Pointers"],
    screenshots: [],
    websiteUrl: null,
    githubUrl: [],
  },
  {
    slug: "modified-pomodoro-timer",
    group: "Archive",
    title: "AI-Backed Custom Pomodoro Timer",
    category: "Full Stack / Hardware",
    date: "May 2025",
    status: "Completed",
    summary:
      "A Pomodoro timer that tracks focus sessions and breaks and offers personalized feedback.",
    description:
      "Collaborated on a team of 4 and built an AI-driven backend using Gemini API to analyze usage patterns and deliver personalized productivity insights.",
    highlights: [
      "Built activity tracking with React and JavaScript.",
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
    group: "Archive",
    title: "Navigation System",
    category: "Algorithms",
    date: "March 2025",
    status: "Completed",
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
    group: "Archive",
    title: "6 Degrees of Separation",
    category: "Algorithms",
    date: "December 2024",
    status: "Completed",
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
    group: "Archive",
    title: "Movie Player with Doubly Linked List",
    category: "Algorithms",
    date: "November 2024",
    status: "Completed",
    summary: "A C++ movie player with reel-to-reel playback controls.",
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
