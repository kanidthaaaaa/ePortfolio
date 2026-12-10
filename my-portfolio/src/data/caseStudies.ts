
export interface CaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  role: string;
  timeline: string;
  platform: string;
  tools: string[];
  overview: string;
  problem: string;
  approach: string;
  implementation: string;
  outcome: string;
  coverImage: string;
  images: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "ecommerce-marketing",
    title: "E-commerce Sales & Marketing Analysis",
    subtitle:
      "Analyzing sales performance, customer purchasing behavior and marketing activities to uncover business insights, identify valuable customer segments and support data-driven marketing decisions.",
    category: "Data Analysis",
    year: "2019 Dataset",
    role: "Data Analyst",
    timeline: "November 2026",
    platform: "Jupyter Notebook",
    tools: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly", "SciPy", "scikit-learn", "openpyxl"],
    overview:
      "This project analyzes one year of e-commerce data from 2019 across five datasets, covering sales, customers, coupons, marketing spend, and tax rates. The objective was to understand business performance, explore customer purchasing patterns, and evaluate marketing effectiveness. The analysis combines data visualization, customer segmentation, and predictive modeling.",
    problem:
      "The business needed a clearer understanding of its sales performance and customer behavior. It was important to identify which products and customer groups contributed most to revenue, how effectively customers were retained, and how marketing expenditure related to sales. These insights could help the business make better marketing decisions.",
    approach:
      "I explored the datasets to identify patterns in revenue, customer purchasing behavior, and product performance. The analysis included monthly sales trends, customer retention, coupon usage, and online versus offline marketing expenditure. I also examined relationships between marketing spending and revenue to identify potential business insights.",
    implementation:
      "I used Python libraries such as Pandas and NumPy to clean, transform, and combine the five datasets. Matplotlib and Seaborn were used to create visualizations and explore business performance. I also applied RFM analysis and K-Means clustering for customer segmentation, followed by Logistic Regression and Random Forest models to explore customer value and purchase intervals.",
    outcome:
      "The analysis identified key revenue trends, valuable customer segments, and patterns in customer retention and purchasing behavior. It also provided insights into product performance, discount usage, and marketing expenditure. These findings were translated into recommendations to support customer retention and more effective marketing strategies.",
    coverImage: "/images/projects/ecommerce.png",
    images: [],
  },
  {
    slug: "zomato-analysis",
    title: "Zomato Data Analysis",
    subtitle:
      "Analyzing delivery data to identify the key factors affecting delivery time and provide insights to improve operational efficiency.",
    category: "Data Analysis",
    year: "2026",
    role: "Data Analyst",
    timeline: "April 2026",
    platform: "Jupyter Notebook",
    tools: [
  "Python",
  "Pandas",
  "NumPy",
  "Matplotlib",
  "Seaborn",
  "Plotly",
  "Excel",
  "SciPy",
  "Scikit-learn"
],
    overview: "This project analyzes Zomato delivery data containing over 45,000 records to understand delivery performance and identify factors that contribute to delays. The analysis focuses on delivery time, traffic conditions, weather, distance, and driver-related information. The goal was to discover operational patterns and present data-driven recommendations through an interactive Excel dashboard.",
    problem: "Delivery delays can affect customer satisfaction and the overall delivery experience. However, delivery time may be influenced by several factors, including traffic congestion, weather conditions, distance, and delivery workload. This project investigates which factors are associated with longer delivery times and where operational improvements may be needed.",
    approach: "The analysis explored delivery-time distributions and compared average delivery times across traffic conditions, weather, and city types. Statistical methods, including correlation, regression, and chi-square testing, were used to examine relationships between variables. The findings were presented through visualizations to make delivery patterns and performance trends easier to understand.",
    implementation: "Python was used to clean, transform, and analyze the dataset with Pandas and NumPy. Matplotlib, Seaborn, and Plotly supported exploratory analysis and data visualization, while statistical techniques helped evaluate relationships between delivery factors. Excel was also used to build an interactive dashboard with PivotTables, PivotCharts, and slicers, allowing users to explore delivery performance from different perspectives.",
    outcome: "The analysis found that traffic congestion was one of the strongest factors associated with longer delivery times, while unfavorable weather conditions were also linked to increased delivery time. Most deliveries were completed within approximately 20–30 minutes, with average delivery time around 26–27 minutes. The dashboard helped communicate these findings and supported recommendations such as improving delivery routes, managing peak-hour workloads, and preparing for weather-related delays.",
    coverImage: "/images/projects/zomato.png",
    images: [],
  },
  {
    slug: "student-notice-board",
    title: "Student Notice Board",
    subtitle:
      "A university announcement management system that helps staff publish and manage campus announcements while allowing students and visitors to access important information.",
    category: "Web Development",
    year: "2026",
    role: "Backend Developer",
    timeline: "November 2026",
    platform: "Web Application",
    tools: ["React", "Node.js", "Express", "MySQL", "Sequelize"],
    overview: "Student Notice Board is a web-based platform designed to simplify how universities manage and share announcements. Staff members can log in to create, edit, delete, and manage announcements, while visitors can browse published notices. The system also provides a dashboard to help staff monitor announcement activity and status.",
    problem: "University announcements can become difficult to organize and access when information is shared across different channels. Staff need a centralized platform to manage announcements, organize them by category, and control their publication status. This project aims to make announcement management more organized and accessible.",
    approach: "The project began by identifying the main requirements for announcement management and staff access control. The database structure was designed to organize staff accounts, announcement details, and categories. The system also considered different announcement statuses, including draft, published, and archived, to support the announcement workflow.",
    implementation: "The platform was developed using React for the frontend and Node.js with Express.js for the backend. MySQL and Sequelize were used to manage relational data, while session-based authentication and password hashing helped protect staff accounts. Additional features include announcement management, category filtering, search, pinning announcements, image uploads, and a dashboard displaying announcement statistics.",
    outcome: "The project delivered a centralized platform for staff to manage university announcements and for visitors to view published notices. It implemented role-based access through staff authentication and server-side authorization checks to protect announcement management operations. The dashboard and organization features also made it easier to monitor and manage announcements.",
    coverImage: "/images/projects/notice-board.png",
    images: [],
  },
  {
    slug: "fmis-website",
    title: "FMIS Website",
    subtitle:
      "Developing responsive government website interfaces and improving the presentation of Financial Management Information System.",
    category: "Web Development",
    year: "2026",
    role: "Frontend Developer Intern",
    timeline: "June 2026",
    platform: "Web Application",
    tools: ["React", "TypeScript", "Tailwind CSS"],
    overview: "During my frontend development internship at the Ministry of Economy and Finance (MEF), I contributed to the development of the Financial Management Information System (FMIS) website. The project focused on presenting information about the FMIS program, its activities, resources, and updates through a structured and accessible interface. My primary responsibility was working on the website's frontend and user interface.",
    problem: "The website needed a clear and organized structure to present information about the FMIS program to different audiences. Important content, including news, resources, forms, and program information, needed to be accessible through intuitive navigation. The challenge was to create a consistent and responsive interface while maintaining a professional government website appearance.",
    approach: "I explored government website designs and reviewed existing website structures to understand how information could be organized effectively. I focused on page layouts, navigation, typography, color consistency, and responsive behavior. These considerations helped guide the implementation of a professional and user-friendly interface.",
    implementation: "I contributed to the frontend development using React, TypeScript, and Tailwind CSS. My work involved building and styling website sections and pages, implementing reusable components, and improving responsive layouts across different screen sizes. I also worked with animations and visual elements to create a consistent user experience throughout the website.",
    outcome: "The frontend contributions helped establish a more structured and consistent presentation of FMIS information. The website provided organized navigation to key sections, including program information, news, resources, forms, and other content. This work also gave me practical experience contributing to a real-world government website within a professional working environment.",
    coverImage: "/images/projects/fmis.png",
    images: [],
  },
];
