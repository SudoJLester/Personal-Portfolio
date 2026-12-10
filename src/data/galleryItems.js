export const HOBBIES = "Creative pursuits";
export const MUSIC = "Favorite music";

// Shown when any image fails to load, including album covers hosted elsewhere.
export const FALLBACK_IMAGE = `${import.meta.env.BASE_URL}images/placeholder-unavailable.svg`;

export const galleryItems = [
  { id: "photography", group: HOBBIES, title: "Photography", subtitle: "Visual Arts & Media", image: `${import.meta.env.BASE_URL}images/photography.jpg`, alt: "Photography sample shot" },
  { id: "music-gear", group: HOBBIES, title: "Guitar and Drums", subtitle: "Music Performance", image: `${import.meta.env.BASE_URL}images/gitadrum.jpg`, alt: "Guitar and drums performance setup" },
  { id: "workbench", group: HOBBIES, title: "PC Build & Workbench", subtitle: "Hardware & Diagnostics", image: `${import.meta.env.BASE_URL}images/placeholder-workbench.svg`, alt: "Placeholder: PC Workbench" },
  { id: "december-again", group: MUSIC, title: "December (Again)", subtitle: "Neck Deep", image: "https://images.genius.com/e3c62a5aa59cdec4da51be8e6b3c723f.604x604x1.jpg", alt: "Cover art for December (Again) by Neck Deep" },
  { id: "vessel", group: MUSIC, title: "Vessel (Album)", subtitle: "Twenty One Pilots", image: "https://upload.wikimedia.org/wikipedia/en/0/0f/Twenty_One_Pilots_-_Vessel.png", alt: "Cover art for Vessel by Twenty One Pilots" },
  { id: "i-really-want-to-stay-at-your-house", group: MUSIC, title: "I Really Want To Stay At Your House", subtitle: "Samuel Kim & Lorien", image: "https://images.genius.com/4d76183ec9a3ec70120a2a95dfc5659b.1000x1000x1.jpg", alt: "Cover art for I Really Want To Stay At Your House by Samuel Kim and Lorien" },
  { id: "me-myself-and-i", group: MUSIC, title: "Me Myself & I", subtitle: "5 Seconds of Summer", image: "https://i.scdn.co/image/ab67616d0000b273fddd80525ad3a84c0cc4fdb8", alt: "Cover art for Me Myself & I by 5 Seconds of Summer" },
];
