export interface Project {
  id: string | number;
  Img: string;
  Title: string;
  Description: string;
  Link?: string;
  TechStack?: string[];
  Features?: string[];
  Github?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    Img: "/project/project1.jpg",
    Title: "Social Media Platform",
    Description:
      "A full-stack social media platform that supports posting, group interactions, real-time notifications, and media sharing. The system is designed with a clear backend architecture, scalable APIs, and seamless data flow between web and mobile applications.",
    Github: "https://github.com/Dun-Khoii/DailyVibe---Social-Media-Platform",
    TechStack: [
      "Node.js",
      "Express.js",
      "TypeScript",
      "React.js",
      "React Native",
      "MongoDB",
      "Redis",
      "Tailwind CSS",
      "Socket.IO",
      "JWT",
      "Cloudinary",
      "Agora",
    ],
    Features: [
      "User authentication and authorization using JWT with refresh tokens",
      "User profile management with avatar upload and personal information",
      "Post creation with text and image/video media sharing",
      "Commenting system with nested replies and reactions",
      "Social interactions including friend requests, following, and content reactions",
      "Group creation and management with public and private privacy settings",
      "Real-time messaging system for private and group chats using Socket.IO",
      "Real-time notification system for user activities",
      "Media storage and optimization using Cloudinary",
      "Content moderation with background processing using queues",
      "Payment integration for premium features and advertising",
      "Admin dashboard for managing users, posts, reports, ads, and system activities",
    ],
  },
{
  id: 2,
  Img: "/project/project2.jpg",
  Title: "Music Web",
  Description:
    "A web-based music streaming platform that allows users to upload, manage, and listen to music. The system supports playlists, role-based content management, and optimized audio streaming for a smooth listening experience.",
  Github: "https://github.com/Dun-Khoii/Project2-MusicWeb",
  TechStack: [
    "Laravel",
    "PHP",
    "MySQL",
    "Blade",
    "JavaScript",
    "Tailwind CSS",
    "Git"
  ],
  Features: [
    "User authentication and role-based access control",
    "Music upload and management with metadata handling",
    "Playlist creation and management",
    "Content moderation system for uploaded songs",
    "Audio streaming optimized using DASH protocol",
    "Chunk-based MP3 processing for efficient playback",
    "Simple copyright detection using hashing to identify song ownership",
    "Responsive web interface for music browsing and playback"
  ]
}

];
