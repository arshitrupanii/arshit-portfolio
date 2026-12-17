export interface ProjectItem {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  technologiesLine?: string;
  techStack: string[];
  liveUrl?: string;
  sourceUrl?: string;
  mockupVariant: "triple" | "sidebar" | "heroSplit";
}

export interface ExperienceItem {
  id: string;
  status: string;
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
  technologiesLine: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  gpa: string;
}

export const PORTFOLIO_DATA = {
  monogram: "AR",
  firstName: "Arshit",
  lastName: "rupani",
  fullName: "Arshit rupani",
  headline: "Full Stack Developer",
  location: "Surat, India",
  email: "arshitrupani6@gmail.com",
  phone: "9737994536",
  accentColor: "#cc46a0",
  summary:
    "Full Stack Developer skilled in building scalable and responsive web applications using React.js, Node.js, Express.js, and MongoDB/MySQL. Experienced in developing RESTful APIs, secure authentication, real-time features, payment integrations, and database-driven applications. Strong understanding of backend architecture, API design, and modern web development practices, with a focus on writing clean, maintainable, and production-ready code.",
  projects: [
    {
      id: "1c36e916-fbd5-4349-8779-6214fd9bd7c5",
      title: "Yaro Chat app",
      paragraphs: [
        "Developed a real-time chat application using the MERN stack with Socket io for instant messaging and live communication. Implemented JWT-based authentication with protected routes and secure user sessions. Built RESTful APIs for user management, conversations, messages, and real-time chat functionality. Added online/offline status, message timestamps, and real-time updates for an interactive messaging experience. Designed a responsive interface using React.js, Tailwind CSS, and DaisyUI.",
      ],
      technologiesLine:
        "Technologies / Tools Used : Socket.io, JWT, MongoDB, Express, Node.js, React, Axios, Cloudinary, Render, Tailwind",
      techStack: [
        "Socket.io",
        "JWT",
        "MongoDB",
        "Express",
        "Node.js",
        "React",
        "Axios",
        "Cloudinary",
        "Render",
        "Tailwind",
      ],
      liveUrl: "https://yaroo-arshit.onrender.com/",
      sourceUrl: "https://github.com/arshitrupanii/yaroo",
      mockupVariant: "triple",
    },
    {
      id: "f50c5c27-502d-43c5-9454-9c9d248459eb",
      title: "LinkedIn",
      paragraphs: [
        "Developed a full-stack LinkedIn-style social networking platform using React.js, Node.js, Express.js, MongoDB, and Tailwind CSS. Built RESTful APIs for user authentication, profiles, posts, connections, comments, and social interactions. Implemented secure JWT-based authentication and protected API routes for user access control. Integrated Cloudinary for efficient image and media management. Used TanStack Query and Axios for API communication, caching, and efficient frontend data management.",
      ],
      technologiesLine:
        "Technologies / Tools Used : Express.js, MongoDB, TanStack Query, cloudinary, React, Axios, Daisyui, vercel, Tailwind",
      techStack: [
        "Express.js",
        "MongoDB",
        "TanStack Query",
        "cloudinary",
        "React",
        "Axios",
        "Daisyui",
        "vercel",
        "Tailwind",
      ],
      liveUrl:
        "https://linkedin-clone-frontend-lcp89nlxt-arshitrupaniis-projects.vercel.app/",
      sourceUrl: "https://github.com/arshitrupanii/linkedin-clone",
      mockupVariant: "sidebar",
    },
    {
      id: "bbd53ceb-d93e-4d17-8529-b38331757dc1",
      title: "ClgBuddy",
      bullets: [
        "Built scalable REST APIs using Node.js, Express.js, and MySQL for user authentication, college content, subscriptions, and account management.",
        "Implemented secure JWT-based authentication with OTP verification, protected routes, and role-based access control.",
        "Integrated Razorpay payment gateway for subscription purchases and maintained payment/order transaction data.",
        "Designed modular backend architecture with controllers, routes, middleware, validation, and centralized error handling.",
        "Implemented database operations and API integrations focused on security, maintainability, and reliable application performance.",
      ],
      technologiesLine:
        "Technologies / Tools Used : Express.js, MySQL, Zustand, Node.js, React, Tailwind CSS, Github actions",
      techStack: [
        "Express.js",
        "MySQL",
        "Zustand",
        "Node.js",
        "React",
        "Tailwind CSS",
        "Github actions",
      ],
      mockupVariant: "heroSplit",
    },
    {
      id: "e6c0f3ab-8c5a-47e0-9f88-f810ab911005",
      title: "Twitter",
      paragraphs: [
        "Twitter is a full-stack social media application inspired by Twitter (X), built using Next.js, React, TypeScript, and Tailwind CSS. It includes user authentication and account management using Clerk, database integration with Prisma, and file upload functionality using UploadThing. The application is designed to provide a modern social networking experience with a responsive user interface and reusable UI components, demonstrating skills in full-stack development, authentication integration, database management, and modern web technologies.",
      ],
      techStack: [
        "Next.js",
        "tailwindcs",
        "Clerk",
        "Prisma",
        "PostgreSQL",
        "uploadthing",
        "React",
      ],
      liveUrl: "https://twitter.arshitrupani.me/",
      sourceUrl: "https://github.com/arshitrupanii/twitter",
      mockupVariant: "triple",
    },
    {
      id: "d624e33a-2e92-44b2-8b3f-cfaf36eee287",
      title: "Emp management",
      paragraphs: [
        "Employee Task Management System is a task management application built using React.js, Vite, and Tailwind CSS that allows administrators to manage and assign tasks to employees efficiently. It features separate admin and employee login systems, an admin dashboard for creating and assigning tasks, and an employee dashboard where users can view their assigned tasks and update their completion status. The application uses React Context API for authentication and state management, along with LocalStorage for persistent data storage, providing a simple and responsive interface for managing employee tasks and tracking work progress.",
      ],
      techStack: ["React", "Tailwind CSS", "local storage", "JavaScript"],
      liveUrl: "https://emp-manage-arshit.vercel.app/",
      sourceUrl: "https://github.com/arshitrupanii/emp-manage",
      mockupVariant: "sidebar",
    },
  ] satisfies ProjectItem[],
  experiences: [
    {
      id: "6359ed9c-8fa3-4c93-ad4d-c0fe353462b6",
      status: "Passed",
      role: "Full stack developer Intern Full-time",
      company: "MNM IT Services",
      location: "Surat",
      period: "Oct 2025 - Dec 2025",
      bullets: [
        "Developed and maintained responsive full-stack web applications using React, Tailwind CSS, Node.js, Express, and MySQL/MongoDB; managed global state with Zustand and Redux Toolkit.",
        "Designed and implemented RESTful APIs and secure authentication (JWT and OTP), integrating third-party services including Razorpay for payments and Cloudinary for media storage.",
        "Built real-time features with Socket.io, creating modular backend services focused on scalability, maintainability, and security.",
        "Optimized database queries and API endpoints, implementing client-side caching with TanStack Query to improve performance and user experience.",
        "Collaborated with cross-functional teams, followed Git-based workflows, and delivered production-ready features on schedule while maintaining code quality through testing and reviews.",
      ],
      technologiesLine:
        "Technologies / Skills Used : React, Tailwind CSS, Node.js, Express, MySQL, MongoDB, Zustand, Redux Toolkit, JWT, OTP, Razorpay, Cloudinary, Socket.io, TanStack Query",
    },
  ] satisfies ExperienceItem[],
  skillGroups: [
    {
      category: "Programming Languages",
      items: ["JavaScript", "Python", "Java", "C++"],
    },
    {
      category: "Frameworks & Libraries",
      items: [
        "Express.js",
        "Next.js",
        "Socket.io",
        "Node.js",
        "React",
        "Zustand",
        "Redux toolkit",
      ],
    },
    {
      category: "Databases",
      items: ["MongoDB", "MySQL", "PostgreSQL"],
    },
    {
      category: "Tools & Platforms",
      items: ["Git", "Postman", "VS Code", "GitHub", "Docker", "Jira"],
    },
    {
      category: "Soft Skills",
      items: ["Communication", "Teamwork", "Time Management"],
    },
  ] satisfies SkillGroup[],
  educations: [
    {
      id: "f04892fa-9472-436d-891c-f51d2466f2e4",
      period: "Sep 2024 - Apr 2027",
      degree: "Bsc Information technology",
      institution: "SARVAJANIK UNIVERSITY",
      gpa: "7.86",
    },
  ] satisfies EducationItem[],
  languages: ["English", "Gujarati", "Hindi"],
} as const;
