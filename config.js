/**
 * TTVBeastySC Social Hub Configuration
 * ---------------------------------------------------------------------------
 * Edit this file to update links, status badges, Fortnite island codes,
 * music spotlight details, or your weekly streaming schedule.
 * Classic global script (works directly via file:// or any static web host).
 */
window.BEASTY_CONFIG = {
  brand: {
    name: "TTVBeastySC",
    handle: "@ttvbeastysc",
    tagline: "Co-Founder of Living Gold RolePlay • Live Streamer • Fortnite Creative Builder • Music Artist",
    bio: "Co-Founder of Living Gold RolePlay. High-energy Fortnite & GTA V streams, custom Box Fight & FFA maps, and original music. Join Beasty HQ and support the grind with code TTVBEASTYSC.",
    avatar: "assets/avatar.jpg",
    status: {
      text: "LIVE & GRINDING",
      isLive: true
    },
    tags: ["Co-Founder • Living Gold RolePlay", "Fortnite", "GTA V", "Box Fights & FFA", "Music"],
    creatorCode: "TTVBEASTYSC",
    // Tip: Change to "ttvbeastysc" if you ever switch your active Twitch handle.
    twitchChannel: "ttvbeastysc",
    // Placeholder business email — replace with your preferred contact email.
    businessEmail: "admin@nors.win",
    copyright: "© 2026 MooMooVoid. All rights reserved."
  },

  socials: [
    {
      id: "twitch",
      name: "Twitch",
      handle: "twitch.tv/ttvbeastysc",
      description: "Fortnite, GTA V marathons & live community customs",
      url: "https://www.twitch.tv/ttvbeastysc",
      accent: "#9146ff",
      featured: true,
      badge: "LIVE",
      icon: "twitch"
    },
    {
      id: "youtube",
      name: "YouTube",
      handle: "@TTVBeastySC",
      description: "Stream highlights, Shorts, VODs & channel updates",
      url: "https://www.youtube.com/@TTVBeastySC",
      accent: "#ff2a5f",
      featured: true,
      badge: "VIDEOS",
      icon: "youtube"
    },
    {
      id: "discord",
      name: "Discord (Beasty Nation)",
      handle: "Beasty Nation",
      description: "Join custom lobbies, squad up & get going-live pings",
      url: "https://discord.gg/58PcSyPRHR",
      accent: "#5865f2",
      featured: false,
      badge: "COMMUNITY",
      icon: "discord"
    },
    {
      id: "living-gold-discord",
      name: "Living Gold RolePlay Discord",
      handle: "Living Gold RolePlay",
      description: "Join the Living Gold RolePlay community on Discord",
      url: "https://discord.gg/xGACqxMCkp",
      accent: "#5865f2",
      featured: false,
      badge: "COMMUNITY",
      icon: "discord"
    },
    {
      id: "tiktok",
      name: "TikTok",
      handle: "@ttvbeastysc",
      description: "Daily gaming clips, clutches & funny stream moments",
      url: "https://www.tiktok.com/@ttvbeastysc",
      accent: "#00f0ff",
      featured: false,
      badge: "",
      icon: "tiktok"
    },
    {
      id: "twitter",
      name: "X (Twitter)",
      handle: "@TTVBeastySC",
      description: "Live alerts, announcements & community polls",
      url: "https://twitter.com/TTVBeastySC",
      accent: "#e2e8f0",
      featured: false,
      badge: "",
      icon: "twitter"
    },
    {
      id: "instagram",
      name: "Instagram",
      handle: "@ttvbeastysc",
      description: "Reels, gaming setup & behind-the-scenes updates",
      url: "https://www.instagram.com/ttvbeastysc/",
      accent: "#ff2e93",
      featured: false,
      badge: "",
      icon: "instagram"
    },
    {
      id: "fortnite",
      name: "Fortnite Creator Portal",
      handle: "fortnite.com/@ttvbeastysc",
      description: "Play official TTVBeastySC FFA & Box Fight maps",
      url: "https://www.fortnite.com/@ttvbeastysc",
      accent: "#00d4ff",
      featured: false,
      badge: "CREATOR",
      icon: "fortnite"
    },
    {
      id: "music",
      name: "Music (Zachary Marlow)",
      handle: "@ZacharyMarlowOfficial",
      description: "Original music & official artist releases",
      url: "https://www.youtube.com/@ZacharyMarlowOfficial",
      accent: "#a855f7",
      featured: false,
      badge: "MUSIC",
      icon: "music"
    }
  ],

  fortnite: {
    portalUrl: "https://www.fortnite.com/@ttvbeastysc",
    maps: [
      {
        title: "First Person FFA Box Fights",
        mode: "First Person • FFA Box Fights",
        description: "Jump into fast-paced first-person free-for-all box fights by TTVBeastySC.",
        islandCode: "",
        url: "https://www.fortnite.com/@ttvbeastysc"
      }
    ]
  },

  music: {
    artistName: "Zachary Marlow",
    channelHandle: "@ZacharyMarlowOfficial",
    url: "https://www.youtube.com/@ZacharyMarlowOfficial",
    description: "Beyond gaming and live streams, listen to original music tracks and releases on the official Zachary Marlow YouTube channel."
  },

  // Customize your weekly stream schedule slots below.
  schedule: [
    {
      day: "Monday",
      time: "Evening EST",
      activity: "Fortnite Customs & Box Fights",
      tag: "Live on Twitch"
    },
    {
      day: "Wednesday",
      time: "Evening EST",
      activity: "GTA V Marathon",
      tag: "Story & Chaos"
    },
    {
      day: "Friday",
      time: "Evening EST",
      activity: "Community Squads",
      tag: "Viewer Games"
    },
    {
      day: "Weekend",
      time: "Afternoon / Night EST",
      activity: "Creator Map Testing & Grind",
      tag: "Beasty HQ"
    }
  ]
};