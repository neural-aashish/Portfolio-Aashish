/* ------------------------------------------------------------------
   Everything you read on the site lives in this one file.
   Change the text, save, refresh. No build step.
------------------------------------------------------------------- */
const yt = id => `https://www.youtube.com/shorts/${id}`;
const CHANNEL = "https://www.youtube.com/@Ravi_Paribrajak";

window.PORTFOLIO = {
  name: "Ravi",                       // the giant word in the hero
  fullName: "Ravi Paribrajak",        // browser tab title
  role: "Developer, builder, creator",
  startAltitude: 3800,                // metres shown on the altimeter at the top of the page

  about: {
    label: "About me",
    headline: ["I fall for", "strange ideas."],
    body:
      "I'm Ravi, a developer who turns strange ideas into Mac apps, iPhone apps, 3D websites and browser games, " +
      "then films how they work. Most weeks there's a new build, and every one ships with its source code.",
    cta: "See what I've built",
  },

  work: {
    title: "Selected work.",
    blurb: "Apps and 3D websites. Each card opens the Short where I show how it works.",
    // image: a 4:3 picture in assets/work/. Leave it empty and set cover to
    // "dashboard", "terminal" or "notes" for a drawn placeholder instead.
    projects: [
      { title: "Self-Building Portfolio", kind: "Web, motion", note: "464K views", href: yt("o8c0Uh1O-1A"),
        text: "My portfolio, built live by a crew of cursors.", image: "assets/work/self-building.jpg", accent: "#ffcf3f" },
      { title: "Pawtrol", kind: "Mac app", note: "16K views", href: yt("nwAGyixhEfY"),
        text: "A desktop cat that swats your Reels tabs closed.", image: "assets/work/pawtrol.jpg", accent: "#ffb37a" },
      { title: "Anthesis", kind: "WebGL flower shop", note: "", href: CHANNEL,
        text: "Every petal is drawn live and opens as you scroll.", image: "assets/work/anthesis.jpg", accent: "#ffc2d4" },
      { title: "Face ID for Mac", kind: "Mac app", note: "4.7K views", href: yt("MX5mSfaUOqk"),
        text: "Unlock a MacBook with your face, notch and all.", image: "assets/work/face-id-mac.jpg", accent: "#a9c1ff" },
      { title: "Orion Arena", kind: "3D seat picker", note: "5.2K views", href: yt("wwgPPDuKDGU"),
        text: "Pick a seat in 3D and see your real view first.", image: "assets/work/orion-arena.jpg", accent: "#9be7c4" },
      { title: "iDrop", kind: "iPhone and Mac", note: "3.9K views", href: yt("rUDblkN2fKw"),
        text: "Swipe a photo off your iPhone onto your Mac.", image: "assets/work/idrop.jpg", accent: "#d9b8ff" },
    ],
  },

  experience: {
    label: "Work and study",
    title: "Experience.",
    items: [
      {
        when: "October 2026",
        title: "Speaker, GDG DevFest Noida",
        org: "My first tech talk",
        summary: "How I learned by building in public, with live ESP32 demos on stage.",
        stack: ["ESP32", "Arduino", "Live demos"],
      },
      {
        when: "2026 – Present",
        title: "Freelance Developer",
        org: "Remote",
        summary: "Web, AI and IoT projects for clients in Japan, the UK and India.",
        stack: ["React", "Python", "LLM agents"],
      },
      {
        when: "2025 – Present",
        title: "Building in public",
        org: "YouTube and Instagram",
        summary: "A new build most weeks, filmed and shared. 990K+ views on Shorts so far.",
        stack: ["Swift", "three.js", "DaVinci Resolve"],
      },
      {
        when: "2024 – Present",
        title: "B.Tech, Computer Science",
        org: "Undergraduate",
        summary: "Most of my learning still happens after class.",
        stack: ["Python", "JavaScript", "Arduino"],
      },
    ],
  },

  contact: {
    label: "Get in touch",
    headline: ["Let's land", "your next idea"],
    // Add an email and the big link becomes your address, with a copy button.
    // While it's empty, the big link is the one below.
    email: "",
    primary: { label: "Message me on Instagram", href: "https://www.instagram.com/ravi_paribrajakk/" },
    links: [
      { label: "YouTube", href: CHANNEL },
      { label: "Instagram", href: "https://www.instagram.com/ravi_paribrajakk/" },
      { label: "GitHub", href: "https://github.com/Ravi-paribrajak" },
    ],
  },

  // Make the character look like you.
  character: {
    skin: "#d39a6c",
    eyes: "#f39a2e",
    hair: "#16181d",
    hoodie: "#ff5a2b",
    hoodieShade: "#d8431b",
    pants: "#2b303b",
    shoes: "#ffffff",
    cream: "#fff6e2",
  },
};
