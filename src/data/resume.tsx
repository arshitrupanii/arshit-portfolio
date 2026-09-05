import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Java } from "@/components/ui/svgs/java";
import { Csharp } from "@/components/ui/svgs/csharp";
import { Javascript } from "@/components/ui/svgs/javascript";
import { Expressjs } from "@/components/ui/svgs/expressjs";
import { Mongodb } from "@/components/ui/svgs/mongodb";
import { Mysql } from "@/components/ui/svgs/mysql";
import { TailwindCSS } from "@/components/ui/svgs/tailwindcss";
import { ReduxToolkit } from "@/components/ui/svgs/redux";
import { Zustand } from "@/components/ui/svgs/zustand";
import { TanstackQuery } from "@/components/ui/svgs/tanstackquery";
import { Git } from "@/components/ui/svgs/git";

export const DATA = {
  name: "Arshit Rupani",
  initials: "AR",
  url: "https://arshitrupanii.github.io",
  location: "Surat, India",
  locationLink: "https://www.google.com/maps/place/surat",
  description:
    "",
  summary:
    "Passionate about performance optimization and clean architecture. I build full-stack web applications. Currently pursuing a [BSc in Information Technology](/#education) at Sarvajanik University, Surat.",
  avatarUrl: "/me.webp",
  skills: [
    { name: "JavaScript", icon: Javascript },
    { name: "React", icon: ReactLight },
    { name: "Node.js", icon: Nodejs },
    { name: "Express.js", icon: Expressjs },
    { name: "MongoDB", icon: Mongodb },
    { name: "MySQL", icon: Mysql },
    { name: "Tailwind CSS", icon: TailwindCSS },
    { name: "Python", icon: Python },
    { name: "Java", icon: Java },
    { name: "C++", icon: Csharp },
    { name: "Redux Toolkit", icon: ReduxToolkit },
    { name: "Zustand", icon: Zustand },
    { name: "TanStack Query", icon: TanstackQuery },
    { name: "Git", icon: Git },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
  ],
  contact: {
    email: "arshitrupani6@gmail.com",
    tel: "+919737994536",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/arshitrupanii",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/arshit-rupani-828114299", // TODO: Add your actual LinkedIn profile URL
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:arshitrupani6@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "MNM Services",
      href: "#",
      badges: [],
      location: "Surat, India",
      title: "Full Stack Developer",
      logoUrl: "/me.webp",
      start: "Sep 2025",
      end: "Feb 2026",
      description:
        "Full Stack Developer with 3 months of experience building and maintaining web applications. Proficient in frontend and backend development, API integration, and database management. Focused on writing clean, efficient code and delivering responsive, user-centric solutions.",
    },
  ],
  education: [
    {
      school: "Sarvajanik University",
      href: "#",
      degree: "BSc - Information Technology (CGPA: 8.0)",
      logoUrl: "/me.webp",
      start: "2024",
      end: "2027",
    },
  ],
} as const;
