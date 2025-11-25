/**
 * Enhanced Data file for the expanded portfolio
 *
 * Contains all the content data used throughout the portfolio.
 * Expanded with additional projects, skills, testimonials, and timeline data.
 */

// Enhanced skills data with detailed information for the 3D galaxy
export const skillsData = [
  {
    name: "React",
    level: 4,
    category: "Frontend",
    color: "#61DAFB",
    baseColor: "#4A90A4",
    description: "Built scalable SPAs using React with hooks, context, and performance optimization.",
    highlights: [
      "React 18 and App Router experience",
      "Custom hooks and reusable components",
      "State management with context and reducers",
      "SEO and performance tuning",
    ],
  },
  {
    name: "Next.js",
    level: 4,
    category: "Frontend",
    color: "#000000",
    baseColor: "#333333",
    description: "Full-stack framework experience with SSR, SSG, API routes, and SEO best practices.",
    highlights: [
      "App Router and Pages Router usage",
      "Used SSR and SSG where applicable",
      "Built API endpoints with middleware",
      "Deployed multiple projects with Vercel",
    ],
  },
  {
    name: "TypeScript",
    level: 3,
    category: "Frontend",
    color: "#3178C6",
    baseColor: "#2563EB",
    description: "Type-safe frontend and backend code with advanced typings and interfaces.",
    highlights: [
      "Typed API responses",
      "Generics and utility types",
      "Integrated with React and Next.js",
      "Improved dev experience with TS strict mode",
    ],
  },
  {
    name: "Python",
    level: 4,
    category: "Backend",
    color: "#3776AB",
    baseColor: "#1D4ED8",
    description: "Backend development with Django, REST APIs, and automation scripts.",
    highlights: [
      "Built Django REST APIs",
      "Integrated Payment Gateways",
      "Handled basic query optimizations",
      "Auth systems with JWT and sessions",
    ],
  },
  {
    name: "Django",
    level: 4,
    category: "Backend",
    color: "#092E20",
    baseColor: "#14532D",
    description: "Production-grade backend development using Django and Django REST Framework.",
    highlights: [
      "Structured apps with modular design",
      "Implemented role-based access",
      "Secure authentication",
      "PostgreSQL optimization",
    ],
  },
  {
    name: "PostgreSQL",
    level: 3,
    category: "Database",
    color: "#336791",
    baseColor: "#1E40AF",
    description: "Experienced in schema design, query optimization, and integration with Django.",
    highlights: [
      "Designed basic schemas",
      "Used indexing for performance",
      "Managed migrations via Django",
      "Deployed DBs on Railway",
    ],
  },
  {
    name: "Tailwind CSS",
    level: 3,
    category: "Frontend",
    color: "#38BDF8",
    baseColor: "#0EA5E9",
    description: "Rapid UI development with utility-first CSS and responsive design.",
    highlights: [
      "Built design-consistent UIs",
      "Component-level styling",
      "Dark mode support",
      "Used with Next.js projects",
    ],
  },
  {
    name: "DevOps & Deployment",
    level: 3,
    category: "DevOps",
    color: "#F97316",
    baseColor: "#EA580C",
    description: "CI/CD pipelines, Docker, and platform deployment using Railway and Vercel.",
    highlights: [
      "CI/CD with GitHub Actions",
      "Environment config management",
      "Frontend hosting with Vercel",
    ],
  },
  {
    name: "Problem Solving",
    level: 4,
    category: "Soft Skills",
    color: "#FFD93D",
    baseColor: "#EAB308",
    description: "Effective problem-solver with a focus on debugging, optimization, and systems thinking.",
    highlights: [
      "Resolved bugs independently",
      "Profiled and improved slow components",
      "Led feature delivery under tight deadlines",
    ],
  },
];


// Expanded projects data with filtering capabilities
export const expandedProjects = [
  {
    id: "litflip",
    title: "LitFlip",
    description: "Modern SaaS for uploading, storing, and reading PDF/ePub books online with tiered storage.",
    longDescription:
      "A full-stack SaaS application for readers and educators. Users can upload and read PDF or ePub books, access their library online, and manage content across multiple devices. It includes a responsive reading experience, tiered storage plans (Free, Basic, Premium), user authentication, Stripe integration, blog for SEO, and built-in analytics.",
    category: "SaaS",
    technologies: ["Next.js", "Django", "PostgreSQL", "Tailwind CSS", "Paddle", "Railway"],
    images: [
      "/litflip-1.png",
      "/litflip-2.png",
      "/litflip-3.png",
      "/litflip-4.png",
    ],
    liveUrl: "https://litflip.app", // Replace with actual
    // githubUrl: "https://github.com/youruser/litflip", // Replace with your repo
    featured: true,
    year: "2025",
  },
  {
    id: "accounting-system",
    title: "Accounting System",
    description: "Full-stack SaaS accounting platform with sales, inventory, and financial operations.",
    longDescription:
      "A comprehensive accounting SaaS solution built with Django REST Framework and React. It supports features like purchase/sale orders, inventory logging, client and supplier management, financial transactions (deposits, transfers, withdrawals), and a modern Material-UI frontend with responsive design and advanced charts.",
    category: "SaaS",
    technologies: ["React", "Material-UI", "Django", "DRF", "PostgreSQL", "Cloudinary", "Chart.js"],
    images: [
      "/accounting-1.png",
      "/accounting-2.png",
      "/accounting-3.png",
      "/accounting-4.png",
    ],
    // liveUrl: "https://accounting-system.example.com", // Replace with real URL
    githubUrl: "https://github.com/Ahmed48-C/accounting-system-frontend", // Replace with repo
    featured: true,
    year: "2024",
  },
  {
    id: "lenzo-rebuild",
    title: "Lenzo Platform Rebuild",
    description: "Core contributor in rebuilding one of Sudan's largest eCommerce platforms.",
    longDescription:
      "Contributing to the redevelopment of Lenzo (also known as Lezanu), a leading shopping platform in Sudan. My role covered the architecture and implementation of major components across the new environment — including the storefront, backend services, and internal management systems. The rebuild focused on improving performance, streamlining operations, and enhancing user experience for both customers and administrators. Working alongside a team to ensure a robust, scalable, and maintainable solution tailored for high-volume commerce.",
    category: "eCommerce",
    technologies: [], // No specific technologies disclosed
    images: [
      
    ],
    liveUrl: "", // Add if public
    githubUrl: "", // Omit or add private link
    featured: true,
    year: "2025",
  },
  {
    id: "design-playground",
    title: "Design Playground",
    description: "Drag-and-drop UI builder with real-time code output and custom Tailwind styling.",
    longDescription:
      "A web-based interface builder for designing and previewing UI components using Tailwind CSS. Features include a drag-and-drop layout editor, live style adjustments, Tailwind class generation, and export options (JSX, JSON, Classes). Users can preview changes in real time, copy code, or share configuration via links.",
    category: "Developer Tools",
    technologies: ["Next.js", "Tailwind CSS", "Zustand", "Prism.js", "Framer Motion"],
    images: [
      "/playground-1.png",
      "/playground-2.png",
      "/playground-3.png",
    ],
    liveUrl: "https://design-playground-nine.vercel.app/",
    githubUrl: "https://github.com/Ahmed48-C/Design-Playground",
    featured: false,
    year: "2025",
  },  
  {
    id: "tech-company-website",
    title: "Tech Company Website",
    description: "Full-featured company website with blog, team, services, and an admin dashboard.",
    longDescription:
      "A polished and scalable marketing and content platform for a tech company. Built using modern frameworks and UI libraries, the website includes public-facing pages (home, services, about, blog, contact), along with a secure admin portal for managing blog content. It leverages a headless backend, custom API routes, and animated/3D visuals to create an engaging user experience.",
    category: "Web Platform",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Radix UI",
      "Framer Motion",
      "Zod",
      "Three.js",
    ],
    images: [
      "/techcompany-1.png",
      "/techcompany-2.png",
      "/techcompany-3.png",
      "/techcompany-4.png",
    ],
    liveUrl: "https://company-website.example.com", // Replace with actual
    githubUrl: "", // Leave empty or link to a public repo if you ever open source it
    featured: false,
    year: "2025",
  },
  {
    id: "pixel-art-creator",
    title: "Pixel Art Creator",
    description: "Interactive pixel canvas to draw, edit, and export pixel art with tools like brush, fill, and eraser.",
    longDescription:
      "A creative web tool that lets users design pixel art on a grid. Includes features like color picker, adjustable brush and eraser sizes, fill bucket tool, and image export. Users can also generate CSS markup made of divs to embed art directly in web projects. Zooming, and keyboard shortcuts make it intuitive for both fun and functional use.",
    category: "Tool",
    technologies: ["React", "HTML Canvas", "Tailwind CSS", "Zustand"],
    images: [
      "/pixelart-1.png",
      "/pixelart-2.png",
    ],
    liveUrl: "https://pixel-art-creator-ten.vercel.app/", // Replace with real URL
    githubUrl: "https://github.com/Ahmed48-C/pixel-art-creator",
    featured: false,
    year: "2025",
  },
  {
    id: "webcam-rps",
    title: "Webcam Rock Paper Scissors",
    description: "AI-powered rock-paper-scissors game using computer vision and real-time hand detection.",
    longDescription:
      "A real-time interactive game where users play rock-paper-scissors against an AI opponent using only their hand gestures via webcam. Leveraging OpenCV and CVZone's hand tracking module, the system detects player gestures (fist, palm, scissors) and visually renders the AI's move with overlay graphics. Scores are tracked live, with a responsive interface for immediate feedback. This project demonstrates practical computer vision, game logic, and UI integration.",
    category: "AI + Computer Vision",
    technologies: ["Python", "OpenCV", "CVZone", "Real-Time Computer Vision"],
    images: [
      
    ],
    liveUrl: "", // Not applicable for desktop apps
    githubUrl: "https://github.com/Ahmed48-C/WebcamRockPaperScissor",
    featured: false,
    year: "2023",
  }      
]

// Expanded timeline with more detailed milestones
export const expandedTimeline = [
  {
    year: "Stage 4",
    title: "Founder & Lead Developer",
    description: "Building and scaling a SaaS startup using modern full-stack technologies.",
    details:
      "Leading development of a platform built with Next.js, Django, and Tailwind CSS. Focus on product features, performance, and user experience.",
    type: "career",
    icon: "🚀",
    achievements: [
      "Launched LitFlip with active users and subscriptions",
      "Implemented tiered storage and payment integration",
      "Optimized platform speed and UX",
    ],
  },
  {
    year: "Stage 3",
    title: "Full-Stack Developer",
    description: "Delivered several web applications with a focus on frontend and backend integration.",
    details:
      "Built apps with React, Next.js, and Django, including API development and deployment using Railway and Vercel.",
    type: "career",
    icon: "💻",
    achievements: [
      "Completed 5+ projects from concept to deployment",
      "Integrated Stripe and email systems",
      "Improved Lighthouse scores and SEO",
    ],
  },
  {
    year: "Stage 2",
    title: "Certified Web Developer",
    description: "Earned certificates in frontend and backend technologies.",
    details:
      "Completed certifications in React, Next.js, Django, and DevOps fundamentals through online platforms.",
    type: "education",
    icon: "🎓",
    achievements: [
      "Certified in React and Next.js",
      "Completed backend certification with Django",
      "Learned CI/CD and cloud deployment basics",
    ],
  },
  {
    year: "Stage 1",
    title: "Started Coding Journey",
    description: "Self-taught web development, focusing on frontend and backend fundamentals.",
    details:
      "Learned HTML, CSS, JavaScript, and Python through online courses and personal projects.",
    type: "beginning",
    icon: "💡",
    achievements: [
      "Built first responsive website",
      "Explored frameworks like React and Django",
    ],
  },
];

// Testimonials data for the Testimonials Nebula section
export const testimonials = [
  {
    id: 1,
    content:
      "Alex transformed our vision into a stunning digital reality. Their expertise in 3D web technologies and attention to detail is unmatched. The project exceeded all our expectations.",
    author: "Sarah Chen",
    role: "Product Manager",
    company: "TechNova Inc.",
    rating: 5,
    project: "Quantum Dashboard",
  },
  {
    id: 2,
    content:
      "Working with Alex was an absolute pleasure. They brought innovative solutions to complex problems and delivered a product that our users love. Their technical skills are exceptional.",
    author: "Michael Rodriguez",
    role: "CTO",
    company: "DataFlow Systems",
    rating: 5,
    project: "Neural Network Visualizer",
  },
  {
    id: 3,
    content:
      "Alex's ability to blend creativity with technical excellence is remarkable. They created an immersive experience that perfectly captured our brand's essence. Highly recommended!",
    author: "Emily Watson",
    role: "Creative Director",
    company: "Stellar Designs",
    rating: 5,
    project: "Cosmic Music Player",
  },
  {
    id: 4,
    content:
      "The AR portfolio Alex developed for us was groundbreaking. It showcased our work in a completely new way and impressed all our clients. Their expertise in emerging technologies is outstanding.",
    author: "David Kim",
    role: "Founder",
    company: "Innovation Labs",
    rating: 5,
    project: "AR Portfolio Gallery",
  },
  {
    id: 5,
    content:
      "Alex delivered a complex blockchain explorer that made our data accessible and beautiful. Their problem-solving skills and dedication to quality are truly impressive.",
    author: "Lisa Thompson",
    role: "Lead Developer",
    company: "CryptoVision",
    rating: 5,
    project: "Blockchain Explorer",
  },
  {
    id: 6,
    content:
      "The climate tracking dashboard Alex built helps us visualize environmental data in ways we never thought possible. Their passion for meaningful projects really shows in their work.",
    author: "Dr. James Wilson",
    role: "Research Director",
    company: "EcoAnalytics",
    rating: 5,
    project: "Climate Data Tracker",
  },
]

// Social media links
import { Palette, Code, Zap, Users, Lightbulb, Target } from "lucide-react"

export const socialLinks = {
  github: "https://github.com/Ahmed48-C",
  linkedin: "https://www.linkedin.com/in/ahmedmakie/",
  email: "mailto:ahmedmaki791@gmail.com",
  twitter: "https://twitter.com/alexcosmos",
  dribbble: "https://dribbble.com/alexcosmos",
}

// Navigation sections
export const navigationSections = [
  { id: "hero", label: "Home" },
  { id: "bio", label: "Journey" },
  { id: "codex", label: "Philosophy" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
]

export const portfolioStats = {
  yearsExperience: "3+",
  technologiesMastered: "10+",
}

// Add codexItems colors to tailwind.config.ts safeList
export const codexItems = [
  {
    id: "philosophy",
    icon: Palette,
    title: "Design Philosophy",
    subtitle: "Functional meets aesthetic",
    description:
      "I aim to build digital experiences that are both intuitive and visually engaging. Every detail, from layout to animation, supports usability and storytelling.",
    details: [
      "Focused on user-centered design",
      "Clean layouts with emotional appeal",
      "Simple interfaces with subtle complexity",
    ],
    color: "from-purple-400 to-pink-400",
  },
  {
    id: "process",
    icon: Code,
    title: "Development Process",
    subtitle: "Balance of structure and flow",
    description:
      "I follow a practical dev process combining agile methods with fast experimentation. This helps maintain project velocity while ensuring code quality.",
    details: [
      "Start with research and planning",
      "Prototype early for quick validation",
      "Iterative development sprints",
    ],
    color: "from-blue-400 to-cyan-400",
  },
  {
    id: "technology",
    icon: Zap,
    title: "Technology Stack",
    subtitle: "Modern and reliable tools",
    description:
      "I work primarily with the modern JavaScript/TypeScript ecosystem to build scalable and maintainable apps that feel fast and fluid.",
    details: [
      "React & Next.js for frontend",
      "TypeScript for better dev experience",
      "Django Rest Framework for RestAPIs",
    ],
    color: "from-green-400 to-emerald-400",
  },
  {
    id: "collaboration",
    icon: Users,
    title: "Collaboration",
    subtitle: "Wearing every hat",
    description:
      "As a solo founder, I handle design and deployment. I adapt fast, stay organized, and keep progress steady across roles.",
    details: [
      "Managed product lifecycle end-to-end",
      "Balanced tech, UX, and business goals",
      "Built processes to scale solo work",
    ],
    color: "from-orange-400 to-red-400",
  },
  {
    id: "innovation",
    icon: Lightbulb,
    title: "Innovation",
    subtitle: "Exploring what's next",
    description:
      "I enjoy testing new tools and technologies, especially when they unlock new ways to solve UX or performance problems.",
    details: [
      "Tinkering with experimental libraries",
      "Exploring simple AI integrations",
      "Built small 3D/interactive prototypes",
    ],
    color: "from-yellow-400 to-orange-400",
  },
  {
    id: "impact",
    icon: Target,
    title: "Impact",
    subtitle: "Results that matter",
    description:
      "Whether it's reducing load times or simplifying a feature, I care about delivering results that improve both UX and business outcomes.",
    details: [
      "Improved UX through layout changes",
      "Reduced API latency and page weight",
      "Handled accessibility upgrades",
    ],
    color: "from-indigo-400 to-purple-400",
  },
]
