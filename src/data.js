// src/data.js
export const portfolioData = {
  navLinks: [
    { id: 1, label: "About", href: "#about" },
    { id: 2, label: "Skills", href: "#skills" },
    { id: 3, label: "Projects", href: "#projects" },
    { id: 4, label: "Contact", href: "#contact" },
  ],
  hero: {
    name: "Amanuel Mebratu",
    title: "Front-End Developer",
    intro: "I build accessible, responsive, and beautiful web applications.",
    ctaText: "Let’s Connect",
  },
  about: "I am a passionate developer with a love for clean UI/UX and component-driven architecture. Currently studying at Nexus Front-End Boot Camp, I am eager to transition into the tech industry and build products that make a difference.",
  skills: [
    { id: 1, name: "HTML5", icon: "🌐" },
    { id: 2, name: "CSS3", icon: "🎨" },
    { id: 3, name: "JavaScript", icon: "⚡" },
    { id: 4, name: "React", icon: "⚛️" },
    { id: 5, name: "Git & GitHub", icon: "🐙" },
  ],
  projects: [
    {
      id: 2,
      title: "Cinema App Project",
      description: "A movie browsing interface showcasing featured films and search functionality.",
      techStack: ["HTML", "CSS", "JavaScript"],
      liveLink: "#",
      repoLink: "#",
    },
    {
      id: 3,
      title: "Todo List App Project",
      description: "A task manager app with add, remove, and completed task tracking.",
      techStack: ["HTML", "CSS", "JavaScript"],
      liveLink: "#",
      repoLink: "#",
    },
    {
      id: 4,
      title: "Tic Tac Toe Game Project",
      description: "A classic Tic Tac Toe game with player turns and win detection.",
      techStack: ["HTML", "CSS", "JavaScript"],
      liveLink: "#",
      repoLink: "#",
    },
    {
      id: 5,
      title: "FocusFrame Media",
      description: "A landing page for a media studio, designed with clean visuals and animations.",
      techStack: ["HTML", "CSS"],
      liveLink: "#",
      repoLink: "#",
    },
    {
      id: 6,
      title: "I Love Anime",
      description: "A fan page celebrating anime titles and fandom content.",
      techStack: ["HTML", "CSS"],
      liveLink: "#",
      repoLink: "#",
    },
    {
      id: 7,
      title: "What I Love",
      description: "A personal showcase page for favorite hobbies and interests.",
      techStack: ["HTML", "CSS"],
      liveLink: "#",
      repoLink: "#",
    },
  ],
  contact: {
    email: "amanuelmebratu1@gmail.com",
    github: "https://github.com/amen-meb",
    telegram: "https://t.me/amen_meb",
    phone_no: "0925386343",
  }
};