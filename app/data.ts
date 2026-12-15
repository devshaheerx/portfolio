// All the site's content lives here, so you can update it without touching the layout.

export const profile = {
  name: "Syed Shaheer Ahmed",
  role: "Full-Stack Developer (MERN Stack)",
  location: "Karachi, Pakistan",
  email: "syedshaheerahmed90@gmail.com",
  github: "https://github.com/devshaheerx",
  linkedin: "https://www.linkedin.com/in/syedshaheerahmeddev/",
  photo: "/profile.jpg", // put your photo in the public folder with this name
};

// The two download options in the CV menu
export const cvFiles = [
  {
    label: "Resume",
    note: "1 page, full-stack focus",
    href: "/Syed_Shaheer_Ahmed_Resume.pdf",
  },
  {
    label: "Detailed CV",
    note: "2 pages, includes education, robotics and awards",
    href: "/Syed_Shaheer_Ahmed_CV.pdf",
  },
];

export type Project = {
  name: string;
  summary: string;
  hardPart: string;
  stack: string[];
  github: string;
  live?: string; // add a live demo link when you have one
  context?: string;
  preview: "orbit" | "ledger" | "pulse" | "snip";
  image?: string; // optional real screenshot in /public, e.g. "/projects/orbit.png"
};

export const featured: Project[] = [
  {
    name: "Orbit",
    preview: "orbit",
    summary:
      "A Trello-style project management tool where teams create projects, assign tasks, and discuss work in comment threads.",
    hardPart:
      "Keeping every user's board in sync. Socket.io rooms push drag-and-drop moves, comments, typing indicators, and presence live to everyone in a project.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "Tailwind CSS"],
    github: "https://github.com/devshaheerx/CodeAlpha_ProjectManagementTool",
    context: "CodeAlpha internship",
  },
  {
    name: "Ledger",
    preview: "ledger",
    summary:
      "An expense tracker with spending breakdowns, income-vs-expense trends, and budget alerts.",
    hardPart:
      "Production-grade sign-in: email OTP, Google and GitHub OAuth, and JWT refresh-token rotation with sessions across multiple devices.",
    stack: ["React", "Redux Toolkit", "Node.js", "Express", "MongoDB", "Passport.js"],
    github: "https://github.com/devshaheerx/expense-tracker",
  },
  {
    name: "Pulse",
    preview: "pulse",
    summary:
      "A social media platform with profiles, image posts, likes, follows, a personalized feed, and notifications.",
    hardPart:
      "Making every write safe: JWT httpOnly-cookie auth, bcrypt hashing, input validation, and ownership checks on each change.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Cloudinary"],
    github: "https://github.com/devshaheerx/CodeAlpha_SocialMediaPlatform",
    context: "CodeAlpha internship",
  },
  {
    name: "Snip",
    preview: "snip",
    summary:
      "A URL shortener with custom aliases, link expiration, and click analytics.",
    hardPart:
      "Running the Express API as a serverless function on Vercel while keeping redirects fast and analytics accurate.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Vercel"],
    github: "https://github.com/devshaheerx/snip-url-shortener",
  },
];

export const more: { name: string; what: string; stack: string; github: string }[] = [
  {
    name: "E-Commerce Store",
    what: "Product pages, cart, orders, and secure login",
    stack: "MERN, JWT",
    github: "https://github.com/devshaheerx/CodeAlpha_EcommerceStore",
  },
  {
    name: "Brand Shop",
    what: "Storefront with persistent cart, live search, and filters",
    stack: "Next.js 16, Clerk",
    github: "https://github.com/devshaheerx/nextjs-ecommerce",
  },
  {
    name: "Kanban Board",
    what: "Multi-board drag-and-drop task manager",
    stack: "React, Redux Toolkit, Recharts",
    github: "https://github.com/devshaheerx/react-redux-kanban-board",
  },
  {
    name: "Habit Tracker",
    what: "Streaks, progress charts, and per-user data",
    stack: "React, Context API, Recharts",
    github: "https://github.com/devshaheerx/react-habit-tracker",
  },
  {
    name: "Weather App",
    what: "Real-time temperature, humidity, wind speed, and local time for any city",
    stack: "Vanilla JS, Tailwind CSS, WeatherAPI",
    github: "https://github.com/devshaheerx/weather-app",
  },
];

export const experience = [
  {
    role: "Full Stack Development Intern",
    org: "CodeAlpha",
    when: "Sep – Oct 2026",
    where: "Remote",
    points: [
      "Built and shipped three full-stack MERN apps: Orbit, Pulse, and an e-commerce store.",
      "Designed secure REST APIs with JWT authentication, bcrypt, input validation, and role-based access control.",
      "Received a Letter of Recommendation.",
    ],
  },
  {
    role: "Front-End Development Intern",
    org: "Cloud Nine Webbers",
    when: "Jun – Jul 2026",
    where: "Karachi",
    points: [
      "Built responsive interfaces and reusable components with React, Next.js, and TypeScript.",
      "Added smooth, performant animations with GSAP.",
      "Worked in a production-grade team workflow using Git version control.",
    ],
  },
  {
    role: "Web Development Instructor (Intern)",
    org: "Techzone Learning",
    when: "Apr – Jun 2026",
    where: "Karachi",
    points: [
      "Taught HTML, CSS, and JavaScript to beginners through small hands-on projects.",
      "Reviewed each student's code one-on-one and taught them to debug their own work.",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "Redux Toolkit", "Tailwind CSS", "GSAP", "Responsive design"] },
  { group: "Backend", items: ["Node.js", "Express", "REST APIs", "Socket.io", "Serverless functions"] },
  { group: "Database", items: ["MongoDB", "Mongoose", "Aggregation Pipeline", "SQL (basic)"] },
  { group: "Auth & security", items: ["JWT", "OAuth 2.0", "bcrypt", "Clerk", "Role-based access control"] },
  { group: "Tools", items: ["Git", "GitHub", "Postman", "Cloudinary", "Vercel", "Docker (basic)", "Linux/Ubuntu (basic)"] },
  { group: "Also", items: ["Python", "C++", "AI/ML fundamentals", "Arduino", "Raspberry Pi"] },
];

export const awards = [
  "Presenter, 41st All Pakistan IEEEP Students' Seminar 2026",
  "Runner-up with cash prize, Semester Project Exhibition (MAJU)",
  "3rd position in class, First Year Pre-Engineering",
];

export const certifications = [
  "Introduction to Modern AI, Cisco Networking Academy and MAJU, 100% on the final assessment",
  "Introduction to Internet of Things, Cisco (2025)",
  "Python Essentials 1 & 2, Cisco and OpenEDG (2023–2024)",
];

export const uniProjects = [
  {
    name: "Underwater Acoustic Detection System",
    what: "Analyzes acoustic signals to calculate distance and classify underwater objects.",
    badge: "Runner-up, Semester Project Exhibition",
    icon: "waves",
  },
  {
    name: "Theft Detection System",
    what: "Raspberry Pi and PIR sensor system that captures images and sends real-time email alerts on motion.",
    icon: "camera",
  },
  {
    name: "Line Following Robot",
    what: "Autonomous robot that tracks a black line using IR sensors and digital logic ICs.",
    icon: "route",
  },
  {
    name: "Music Playlist App",
    what: "C++ music player built on a doubly linked list to manage and navigate playlists.",
    icon: "music",
  },
];

export const education = [
  {
    degree: "B.E. Computer Systems Engineering",
    school: "Muhammad Ali Jinnah University (MAJU)",
    when: "2022 – 2026",
    detail: "CGPA 3.35 / 4.00, final semester 4.00 / 4.00",
  },
  {
    degree: "Intermediate, Pre-Engineering",
    school: "Fatimiyah Boys College",
    when: "2020 – 2022",
    detail: "81%, A-One grade",
  },
];
