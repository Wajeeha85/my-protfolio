import { img } from "framer-motion/client";

export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title: "I prioritize client collaboration, fostering open communication ",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "I'm very flexible with time zone communications",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "I constantly try to improve",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Tech enthusiast with a passion for development.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },

  {
    id: 5,
    title: "Exploring Python, data structures, and backend concepts for AI",
    description: "The Inside Scoop",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Do you want to start a project together?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 1,
    title: "Synapse",
    des: "Built a real-time AI chatbot with conversation memory and streaming responses using Groq's Llama 3 API. Features include animated UI, dynamic placeholders, and context-aware dialogue.🚀",
    img: "/Screenshot 2026-05-03 211724.png",
    iconLists: ["/next.svg", "/tail.svg", "/javascript.svg", ],
    link: "https://synapse-chi-sooty.vercel.app/",
  },
  {
    id: 2,
    title: "Fitness App",
    des: "Built a fitness app in React with REST API integration, dynamic UI components, and full responsive design across screen sizes.Implemented state management to handle user interactions and workout data across multiple views.",
    img: " /Screenshot 2026-12-21 183522.png",
    iconLists: ["/next.svg", "/javascript.svg", "/tail.svg",],
    link: "https://fitnessapp-sigma-tan.vercel.app/#exercises ",
  },
  {
    id: 3,
    title: "ChattApp",
    des: "Developed a real time chat app with Next.js, TypeScript, Tailwind CSS, and Firebase, supporting authentication, live messaging, and real time online status tracking.Structured Firebase data models to support instant message sync with minimal latency.",
    img: "/Screenshot 2026-05-02 163901.png",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", ],
    link: "https://github.com/Wajeeha85/Chattapp/tree/master",
  },
  {
    id: 4,
    title: "Pizza & Dessert Catalog App",
    des: "Food catalog app using Next.js, TypeScript, Tailwind, and Aceternity UI. Features API-based data and interactive hover cards.",
     img: "/Screenshot 2025-06-22 151841.png",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg",],
    link: "https://github.com/Wajeeha85/PIzza-and-Deserts",
  },
];



export const companies = [
  {
    id: 1,
    name: "cloudinary",
    img: "/cloud.svg",
    nameImg: "/cloudName.svg",
  },
  {
    id: 2,
    name: "appwrite",
    img: "/app.svg",
    nameImg: "/appName.svg",
  },
  {
    id: 3,
    name: "HOSTINGER",
    img: "/host.svg",
    nameImg: "/hostName.svg",
  },
  {
    id: 4,
    name: "stream",
    img: "/s.svg",
    nameImg: "/streamName.svg",
  },
  {
    id: 5,
    name: "docker.",
    img: "/dock.svg",
    nameImg: "/dockerName.svg",
  },
];

export const workExperience = [
  {
    id: 1,
    title: "Frontend developer Intern",
    desc: "Developed effcient and responsive apps using react and Tailwind CSS.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
];

export const socialMedia = [
  {
    id: 1,
    img: "/git.svg",
    link: "https://github.com/wajeeha85",
  },
  // {
  //   id: 2,
  //   img: "/twit.svg",
  // },
  {
    id: 3,
    img: "/link.svg",
    link: "https://www.linkedin.com/in/wajeeha-abbas-dev/",
  },
];