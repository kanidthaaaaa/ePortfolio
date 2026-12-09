import type { Project } from "../types";

export const projects: Project[] = [
  {
    slug: "ecommerce-marketing",
    title: "E-commerce Sales & Marketing Analysis",
    category: "Data Analytics",
    year: "2026",

    description:
      "Analyzing e-commerce sales, customer behavior, and marketing performance to discover business insights.",

    image: "/images/projects/ecommerce.png",

    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Excel",
      "Matplotlib",
    ],
  },

  {
    slug: "zomato-analysis",
    title: "Zomato Data Analysis",
    category: "Data Analytics",
    year: "2026",

    description:
      "Analyzing delivery data to identify the key factors affecting delivery time and provide insights to improve operational efficiency.",

    image: "/images/projects/zomato.png",

    technologies: [
      "Python",
      "Pandas",
      "Data Visualization",
    ],
  },

  {
    slug: "student-notice-board",
    title: "Student Notice Board",
    category: "Full-Stack Development",
    year: "2026",

    description:
      "A university announcement management platform with staff authentication and announcement management.",

    image: "/images/projects/notice-board.png",

    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MySQL",
      "Sequelize",
    ],
  },

  {
    slug: "fmis-website",
    title: "Financial Management Information System",
    category: "Frontend Development",
    year: "2026",

    description:
      "A responsive website developed as part of my frontend internship at the Ministry of Economy and Finance.",

    image: "/images/projects/fmis.png",

    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],
  },
];