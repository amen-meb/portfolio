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

  about: `I'm Amanuel Mebratu, a Mechanical Engineering student at Addis Ababa University and an aspiring front-end developer. I enjoy building responsive, user-friendly, and visually appealing web applications with clean, maintainable code.

Currently, I am studying at the Nexus Front-End Boot Camp, where I am strengthening my skills in HTML, CSS, JavaScript, React, and Git. I enjoy solving problems, learning new technologies, and creating reusable components that deliver a great user experience.

My goal is to grow as a software developer and build innovative digital products that solve real-world problems.`,
 
  skills: [
    { id: 1, name: "HTML5", icon: "🌐" },
    { id: 2, name: "CSS3", icon: "🎨" },
    { id: 3, name: "JavaScript", icon: "⚡" },
    { id: 4, name: "React", icon: "⚛️" },
    { id: 5, name: "Git & GitHub", icon: "🐙" },
  ],

  projects: [
    {
      id: 1,
      title: "Cinema App Project",
      description: "A movie browsing interface showcasing featured films and search functionality.",
      techStack: ["HTML", "CSS", "JavaScript"],
      liveLink: "https://cinema-app-project.vercel.app/",
      repoLink: "https://github.com/amen-meb/cinema_app_project",
    },
    {
      id: 2,
      title: "Todo List App Project",
      description: "A task manager app with add, remove, and completed task tracking.",
      techStack: ["HTML", "CSS", "JavaScript"],
      liveLink: "https://todo-list-app-project-b1iy.vercel.app/",
      repoLink: "https://github.com/amen-meb/todo_list_app_project",
    },
    {
      id: 3,
      title: "Tic Tac Toe Game Project",
      description: "A classic Tic Tac Toe game with player turns and win detection.",
      techStack: ["HTML", "CSS", "JavaScript"],
      liveLink: "https://tic-tac-toe-game-project-nu.vercel.app/",
      repoLink: "https://github.com/amen-meb/Tic_Tac_Toe_Game_Project",
    },
    {
      id: 4,
      title: "FocusFrame Media",
      description: "A landing page for a media studio, designed with clean visuals and animations.",
      techStack: ["HTML", "CSS"],
      liveLink: "https://focus-frame-media.vercel.app/",
      repoLink: "https://github.com/amen-meb/FocusFrame_Media",
    },
    {
      id: 5,
      title: "I Love Anime",
      description: "A fan page celebrating anime titles and fandom content.",
      techStack: ["HTML", "CSS"],
      liveLink: "https://i-love-anime-qprd.vercel.app/",
      repoLink: "https://github.com/amen-meb/I_love_Anime",
    },

  ],


  contact: {
    email: "amanuelmebratu1@gmail.com",
    github: "https://github.com/amen-meb",
    linkedin: "https://www.linkedin.com/in/amen-meb/",
    instagram: "https://www.instagram.com/amen_meb/",
    telegram: "https://t.me/amen_meb",
    phone_no: "0925386343",
  }
};