export const profile = {
  name: "Lester Jimeno",
  subtitle: "2nd Year BSIT Student at Asia Pacific College (Makati City)",
  avatar: `${import.meta.env.BASE_URL}images/placeholder-avatar.svg`,
  tags: ["Music", "Night Owl", "PC Building", "Mobile Phone Repair"],
  about: [
    "Second-year Bachelor of Science in Information Technology student at Asia Pacific College, focused on web programming, cloud infrastructure, and building practical software projects.",
    "Outside coursework, I spend my free time on photography, playing guitar and drums, listening to music, gaming, and building or repairing PC and mobile hardware.",
  ],
};

export const contacts = [
  { icon: "mail", label: "Email", value: "jpjimeno@student.apc.edu.ph", href: "mailto:jpjimeno@student.apc.edu.ph" },
  { icon: "pin", label: "Location", value: "Taguig, Philippines" },
  { icon: "code", label: "GitHub", value: "github.com/Lestercoding", href: "https://github.com/Lestercoding" },
  { icon: "link", label: "LinkedIn", value: "linkedin.com/in/jl-jimeno", href: "https://www.linkedin.com/in/jl-jimeno/" },
];

export const skills = [
  { id: "html", category: "Web & Programming", name: "HTML5", detail: "Semantic markup and W3C validation" },
  { id: "css", category: "Web & Programming", name: "CSS3, Sass, CSS Modules", detail: "Responsive layouts and theme tokens" },
  { id: "js", category: "Web & Programming", name: "JavaScript ES6+ and React", detail: "Hooks, routing, and component composition" },
  { id: "py-java", category: "Web & Programming", name: "Python and Java", detail: "Programming fundamentals, data structures, and algorithms" },
  { id: "git", category: "Dev Workflows & OS", name: "Git and GitHub", detail: "Branching workflows and code review" },
  { id: "tooling", category: "Dev Workflows & OS", name: "VS Code and Vite", detail: "Project setup and debugging" },
  { id: "figma", category: "Dev Workflows & OS", name: "Figma", detail: "UI/UX wireframing and prototyping" },
  { id: "linux", category: "Dev Workflows & OS", name: "Linux", detail: "Ubuntu, Fedora, CachyOS (Arch), and Linux Mint" },
  { id: "pc", category: "Hardware & Diagnostics", name: "Custom PC Building", detail: "Component selection, assembly, and diagnostics" },
  { id: "phone", category: "Hardware & Diagnostics", name: "Mobile Phone Repair", detail: "Hardware fault isolation and part replacement" },
  { id: "photoshop", category: "Media & Post-Production", name: "Adobe Photoshop", detail: "Image editing and graphic design" },
  { id: "premiere", category: "Media & Post-Production", name: "Premiere Pro and After Effects", detail: "Video editing and post-production" },
  { id: "resolve", category: "Media & Post-Production", name: "DaVinci Resolve", detail: "Video editing and post-production" },
];

// Derived from the list above so a new category never needs a second edit.
export const skillCategories = [...new Set(skills.map((skill) => skill.category))];

export const projects = [
  {
    id: "jl-dev",
    title: "JL.dev React Portfolio",
    category: "Web & Cloud",
    isCompleted: false,
    description: "Multi-route React and Vite app built for MOBPROG IT252, with Portal previews, lazy-loaded routes, and a remembered light or dark theme.",
    stack: ["React", "Vite", "React Router", "Sass"],
    highlights: [
      "Three routes (Profile, Gallery, Guestbook) loaded on demand with React.lazy",
      "Theme choice saved in localStorage and synced across open tabs",
      "Gallery and project previews rendered through a keyboard-friendly React Portal",
    ],
  },
  {
    id: "lockedin",
    title: "LockedIn Static Web Portfolio",
    category: "Web & Cloud",
    isCompleted: true,
    description: "A basic multi-page HTML5 and CSS3 personal website that this React version replaces.",
    stack: ["HTML5", "CSS3"],
    highlights: [
      "Three pages: Profile, Skills and Experience, Interests and Projects",
      "Montserrat and Nunito type pairing, carried over into JL.dev",
      "Float-based card rows built with a clearfix layout",
    ],
  },
  {
    id: "hardware",
    title: "Custom Desktop and Hardware Diagnostics",
    category: "Hardware & Linux",
    isCompleted: false,
    description: "PC component assembly, Linux environment setup, and mobile device repair.",
    stack: ["PC hardware", "Linux", "Mobile repair"],
    highlights: [
      "Component selection and assembly for desktop builds",
      "Installs and daily use across Ubuntu, Fedora, CachyOS, and Linux Mint",
      "Fault isolation and part replacement on mobile phones",
    ],
  },
  {
    id: "after-effects",
    title: "Adobe After Effects Motion Project",
    category: "Media & Post-Production",
    isCompleted: true,
    description: "Motion graphics, keyframe animation, and compositing edit produced in Adobe After Effects.",
    stack: ["After Effects", "Premiere Pro", "Motion Graphics"],
    videoUrl: "https://www.facebook.com/reel/2327700767757737/",
    highlights: [
      "Keyframe timing, motion transitions, and visual effects compositing in After Effects",
      "Audio sync, color finishing, and export workflow for social video playback",
  ],
},
  {
    id: "scrobbl",
    title: "SCROBBL Music Tracker",
    category: "Web & UI/UX",
    isCompleted: true,
    description: "Music-tracking web application converted from a USERDES UI/UX prototype into a modular React and Tailwind CSS app.",
    stack: ["React", "Vite", "Tailwind CSS"],
    projectUrl: "https://github.com/Lestercoding/SCROBBL",
    linkLabel: "GitHub Repo",
    highlights: [
      "Converted static USERDES prototype screens into reusable, normalized React components",
      "Interactive dashboard panels, clickable album and track views, and responsive profile banners",
      "Structured repository workflow with clean modular file organization",
    ],
  },
  {
    id: "after-effects",
    title: "Adobe After Effects Motion Project",
    category: "Media & Post-Production",
    isCompleted: true,
    description: "Motion graphics, keyframe animation, and compositing edit produced in Adobe After Effects.",
    stack: ["After Effects", "Premiere Pro", "Motion Graphics"],
    projectUrl: "https://www.facebook.com/reel/2327700767757737/",
    linkLabel: "Sample Work",
    highlights: [
      "Keyframe timing, motion transitions, and visual effects compositing in After Effects",
      "Audio sync, color finishing, and export workflow for social video playback",
    ],
  },



];
