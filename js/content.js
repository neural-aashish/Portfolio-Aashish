/* ------------------------------------------------------------------
   Everything you read on the site lives in this one file.
   Change the text, save, refresh. No build step.
------------------------------------------------------------------- */
const GH = "https://github.com/neural-aashish";
const LI = "https://www.linkedin.com/in/aashish-pandey-948b0536b/";

window.PORTFOLIO = {
  name: "Aashish",                    // the giant word in the hero
  fullName: "Aashish Pandey",         // browser tab title
  role: "Founder & CEO at Sutra · AI, Geospatial & Web",
  startAltitude: 3800,                // metres shown on the altimeter at the top of the page

  about: {
    label: "About me",
    headline: ["I turn data into", "living systems."],
    body:
      "I'm Aashish, Founder & CEO at Sutra and a B.Tech AI & Data Science builder in Jaipur. " +
      "Trained in Geospatial & LiDAR analytics at IIRS/ISRO, I build real-time computer vision apps, intelligent web experiences, and data-driven products.",
    cta: "Explore what I've built",
    portrait: {
      src: "assets/aashish-pixel.webp",
      alt: "High-definition pixel-art portrait of Aashish Pandey",
      caption: "Aashish Pandey",
      badge: "Jaipur · AI & Geospatial",
    },
  },

  work: {
    title: "Selected work.",
    blurb: "Computer vision, AI fitness, geospatial analytics, and web builds. Click any card to inspect the code or project.",
    projects: [
      {
        title: "Hill Climb Gesture",
        kind: "OpenCV, MediaPipe",
        note: "Real-time CV",
        href: `${GH}/Hand-Controlled-Car-Game`,
        text: "Webcam hand-tracking turns live finger gestures into throttle and brake game controls.",
        cover: "hillclimb",
        accent: "#ffcf3f",
      },
      {
        title: "Gesture Puzzle",
        kind: "Python, Computer Vision",
        note: "Pinch controls",
        href: `${GH}/Puzzle-game`,
        text: "Pinch to pick, drag, and snap puzzle tiles across the screen using camera tracking.",
        cover: "puzzle",
        accent: "#ffb37a",
      },
      {
        title: "Fruit Ninja CV",
        kind: "Python, MediaPipe",
        note: "Physics engine",
        href: `${GH}/fruit-ninja`,
        text: "Tracks your index finger as a virtual blade with real-time collision physics.",
        cover: "fruitninja",
        accent: "#ff9bb3",
      },
      {
        title: "PoseCoach AI",
        kind: "TensorFlow.js, Web AI",
        note: "Browser ML",
        href: `${GH}/Pose-coach`,
        text: "Real-time browser pose estimation for posture feedback, form tracking, and rep counting.",
        cover: "posecoach",
        accent: "#9be7c4",
      },
      {
        title: "See-Pack",
        kind: "TypeScript, Next.js",
        note: "Full-stack web",
        href: `${GH}/See-Pack`,
        text: "Modern catalog and web storefront engineered cleanly with Next.js and TypeScript.",
        cover: "seepack",
        accent: "#a9c1ff",
      },
      {
        title: "Geospatial & LiDAR AI",
        kind: "IIRS / ISRO",
        note: "Grade A+",
        href: LI,
        text: "Ecosystem remote-sensing and LiDAR spatial analysis powered by AI workflows.",
        cover: "lidar",
        accent: "#d9b8ff",
      },
    ],
  },

  experience: {
    label: "Work and study",
    title: "Experience.",
    items: [
      {
        when: "Nov 2026 – Present",
        title: "Founder & CEO",
        org: "Sutra · Jaipur, India",
        summary: "Leading product vision and building AI-first, data-driven software solutions.",
        stack: ["Product Strategy", "AI Systems", "Leadership"],
      },
      {
        when: "Aug 2025 – Present",
        title: "B.Tech, Computer Science",
        org: "Rajasthan Technical University, Kota",
        summary: "Specializing in Artificial Intelligence & Data Science while shipping full-stack and computer vision builds.",
        stack: ["Python", "MERN Stack", "TensorFlow.js"],
      },
      {
        when: "Oct 2025 – Aug 2026",
        title: "Data, MongoDB & AI Search",
        org: "Tata & Deloitte (Forage) · MongoDB · Semrush",
        summary: "Certified in enterprise data visualization, MongoDB architecture, and technical SEO for AI search.",
        stack: ["Power BI", "SQL", "MongoDB", "SEO"],
      },
      {
        when: "Jun 2024 – Feb 2026",
        title: "Geospatial & LiDAR Analysis",
        org: "IIRS, Indian Space Research Organization (ISRO) · Grade A+",
        summary: "Completed Geospatial & LiDAR Data for Ecosystem Analysis using remote sensing and AI.",
        stack: ["LiDAR", "Remote Sensing", "Geospatial AI"],
      },
    ],
  },

  contact: {
    label: "Get in touch",
    headline: ["Let's build", "something smart."],
    email: "pandeyaashish603@gmail.com",
    primary: { label: "Connect on LinkedIn", href: LI },
    links: [
      { label: "GitHub", href: GH },
      { label: "LinkedIn", href: LI },
      { label: "X", href: "https://x.com/AashishPan13357" },
      { label: "Instagram", href: "https://instagram.com/retarded_dv" },
    ],
  },

  // Character palette matched to Aashish's uploaded photo
  character: {
    skin: "#d29062",
    eyes: "#3b2316",
    hair: "#16181d",
    hoodie: "#20242e",
    hoodieShade: "#14171f",
    pants: "#2d4c73",
    shoes: "#ffffff",
    cream: "#fff6e2",
    accent: "#ff5a2b",
    wristThread: "#d93829",
  },
};
