import { PortfolioData } from './types';

export const PORTFOLIO_DATA: PortfolioData = {
  name: "Jyotheeswar",
  role: "Full Stack MERN Developer",
  tagline: "I build modern websites and applications for businesses.",
  image: "https://we-developers-website.vercel.app/joe.developer%20img.png",
  bio: "I am a passionate Full Stack MERN Developer focused on building modern and scalable web applications. I specialize in creating responsive, user-friendly websites that help businesses grow online. With a strong foundation in HTML, CSS, JavaScript, React, Node.js, and MongoDB, I deliver complete end-to-end solutions. I am currently pursuing an MBA in HR and Marketing, which helps me understand both technology and business. I have a keen interest in startups and digital innovation. I enjoy solving real-world problems through clean and efficient code. I am also exploring digital marketing strategies to enhance business growth. I continuously learn and adapt to new technologies to stay ahead in the industry. My goal is to build impactful digital products and grow a successful tech-driven company. I am committed to delivering high-quality work and creating value for clients.",
  skills: [
    { name: "HTML", level: 95 },
    { name: "CSS", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "React", level: 88 },
    { name: "Node.js", level: 80 },
    { name: "MongoDB", level: 75 },
    { name: "Expressjs", level: 82 },
    { name: "VS Code", level: 90 }
  ],
  projects: [
    {
      id: "1",
      title: "Agency Website",
      description: "Modern website for digital agency with responsive design and interactive elements.",
      techStack: ["React", "Tailwind CSS", "Motion"],
      link: "#",
      image: "https://picsum.photos/seed/agency/800/600"
    },
    {
      id: "2",
      title: "E-commerce Store",
      description: "Online store with payment integration, product filtering, and cart functionality.",
      techStack: ["React", "Node.js", "MongoDB", "Stripe"],
      link: "#",
      image: "https://picsum.photos/seed/ecommerce/800/600"
    },
    {
      id: "3",
      title: "Portfolio Website",
      description: "Personal portfolio with smooth animations and dark mode support.",
      techStack: ["React", "Tailwind CSS", "Motion"],
      link: "#",
      image: "https://picsum.photos/seed/portfolio/800/600"
    },
    {
      id: "4",
      title: "Meesho Clone",
      description: "User friendly websites for e-commerce stores with social commerce features.",
      techStack: ["MERN Stack", "Redux", "Tailwind"],
      link: "#",
      image: "https://picsum.photos/seed/meesho/800/600"
    },
    {
      id: "5",
      title: "HTML Document",
      description: "Educational platform building HTML documents for students to learn web development.",
      techStack: ["HTML", "CSS", "JavaScript"],
      link: "#",
      image: "https://picsum.photos/seed/education/800/600"
    }
  ],
  achievements: [
    {
      year: "2024",
      title: "Full Stack Certification",
      description: "Completed advanced MERN stack development course."
    },
    {
      year: "2025",
      title: "MBA Pursuit",
      description: "Currently pursuing MBA in HR and Marketing to bridge tech and business."
    },
    {
      year: "2026",
      title: "Professional Milestones",
      description: "Delivered multiple successful projects for local businesses."
    }
  ],
  contact: {
    email: "jyothishwarnaidu219@gmail.com",
    phone: "+919515214251",
    linkedin: "https://linkedin.com/in/jyotheeswar",
    github: "https://github.com/jyotheeswar"
  }
};
