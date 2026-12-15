import { useState } from "react";
import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png";
import project4 from "../assets/project4.png";
import project5 from "../assets/project5.png";
import project7 from "../assets/project7.png";
import project8 from "../assets/project8.png";
import project9 from "../assets/project9.png";
import project10 from "../assets/project10.png";
import project11 from "../assets/project11.png";
import project12 from "../assets/project12.jpg";
import projectSuryoday from "../assets/suryoday-website-cover.webp";
import { AiOutlineGithub, AiOutlineLink } from "react-icons/ai";
import Reveal from "./Reveal";

const projects = [
  {
    title: "Suryoday Small Finance Bank Website",
    category: "Corporate website · Production",
    description: "Developed the complete corporate website for Suryoday Small Finance Bank. This project showcases the bank’s public-facing digital experience, including its customer-facing pages for banking products, services, and information—not just the MSME lending flow.",
    stack: ["Corporate Website", "Responsive Web Design", "Banking"],
    image: projectSuryoday,
    imageAspectClass: "aspect-[2.16/1]",
    imageFit: "object-contain",
    imageBackground: "bg-white",
    live: "https://suryoday.bank.in/",
    liveLabel: "Visit live website",
  },
  {
    title: "Fliker — Food & Grocery Delivery",
    category: "Production product",
    description: "Backend development for a food and grocery delivery platform. Worked with Node.js services, Firebase notifications, AWS RDS and S3 media storage to support customer, restaurant and delivery-partner experiences.",
    stack: ["Node.js", "Express.js", "Firebase", "AWS RDS", "S3"],
    image: project1,
    live: "https://play.google.com/store/apps/details?id=com.fliker.user",
  },
  {
    title: "Fliker Restaurant",
    category: "Production product",
    description: "Contributed to the restaurant-side experience and supporting backend workflows, helping restaurant partners manage incoming orders and day-to-day operations.",
    stack: ["React", "Node.js", "MySQL", "Firebase"],
    image: project2,
    live: "https://play.google.com/store/apps/details?id=com.reconnecteat.vendor",
  },
  {
    title: "Fliker Delivery Partner",
    category: "Production product",
    description: "Backend development for delivery-partner workflows, including order details, delivery status updates and communication between the delivery app and platform services.",
    stack: ["Node.js", "Express.js", "Firebase", "AWS S3"],
    image: project3,
    live: "https://play.google.com/store/apps/details?id=com.fliker.driver.flikerdriver",
  },
  {
    title: "AI SaaS Platform",
    category: "Full-stack application",
    description: "Built a Next.js application integrating the OpenAI API for prompt-driven content generation. The project explores full-stack product development and connecting AI capabilities to a user-facing workflow.",
    stack: ["Next.js", "React", "OpenAI API"],
    image: project8,
    github: "https://github.com/kaushalsingh0602/Ai_SAAS",
  },
  {
    title: "Video Streaming Web App",
    category: "Full-stack application",
    description: "A MERN-based video platform with user authentication and features for uploading, watching, liking and commenting on videos.",
    stack: ["React", "Node.js", "Express.js", "MongoDB", "JWT"],
    image: project7,
    github: "https://github.com/kaushalsingh0602/video-strumming-",
  },
  {
    title: "CRM Backend",
    category: "Backend application",
    description: "Developed a customer relationship management backend with customer data workflows and automated email notifications, using Node.js and MongoDB.",
    stack: ["Node.js", "MongoDB", "Nodemailer"],
    image: project12,
    github: "https://github.com/kaushalsingh0602/crm",
  },
  {
    title: "Food Delivery Application",
    category: "Full-stack application",
    description: "A full-stack food-ordering experience with menu browsing, customer authentication, order placement, tracking and payment integration.",
    stack: ["React", "Node.js", "Express.js", "MongoDB", "MySQL"],
    image: project5,
    github: "https://github.com/kaushalsingh0602/foodDleveryApp",
    live: "https://food-dlevery-app.vercel.app/",
  },
  {
    title: "Disney+ Hotstar UI Clone",
    category: "Frontend application",
    description: "A responsive streaming-service interface recreation focused on layout, navigation, content categories and interactive UI elements.",
    stack: ["HTML", "CSS", "JavaScript"],
    image: project9,
    github: "https://github.com/kaushalsingh0602/diseny-hotstar",
    live: "https://diseny-hotstar.vercel.app/",
  },
  {
    title: "Conway’s Game of Life",
    category: "Frontend application",
    description: "An interactive React simulation with a configurable grid and controls for running, pausing and adjusting the simulation.",
    stack: ["React", "JavaScript", "CSS"],
    image: project10,
    github: "https://github.com/kaushalsingh0602/conway-file-game",
    live: "https://conway-file-game.vercel.app/",
  },
  {
    title: "Weather App",
    category: "Frontend application",
    description: "A weather application integrating the OpenWeather API, with city search and asynchronous data fetching.",
    stack: ["JavaScript", "HTML", "CSS", "REST API"],
    image: project11,
    github: "https://github.com/kaushalsingh0602/Weather_app-",
    live: "https://weather-app-ten-psi-22.vercel.app/",
  },
  {
    title: "Personal Portfolio",
    category: "Personal website",
    description: "This portfolio, built to present my engineering experience, selected work, technical toolkit and contact information.",
    stack: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
    image: project4,
    github: "https://github.com/kaushalsingh0602/kaushal-portfolio",
  },
];

const Portfolio = () => {
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll ? projects : projects.slice(0, 6);

  return (
    <section className="max-w-[1150px] mx-auto px-6 py-16 scroll-mt-24" id="portfolio">
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="uppercase tracking-[0.25em] text-xs text-purple-300 mb-3">Selected work</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-100">Projects that <span className="text-purple-400">solve problems.</span></h2>
          </div>
          <p className="!text-gray-400 text-base max-w-md">A mix of production product work and independent engineering projects.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {visibleProjects.map((project) => (
            <article key={project.title} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] hover:border-purple-500/40 transition group">
              <div className={`${project.imageAspectClass || "aspect-[16/9]"} overflow-hidden ${project.imageBackground || "bg-gray-900"}`}>
                {project.image ? (
                  <img src={project.image} alt={project.title} loading="lazy" className={`w-full h-full ${project.imageFit || "object-cover"} group-hover:scale-[1.03] transition duration-500`} />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950">
                    <div className="text-center px-6">
                      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-2xl font-bold tracking-tight text-white shadow-lg">S</div>
                      <p className="text-2xl md:text-3xl font-semibold tracking-[0.16em] text-white">{project.brand}</p>
                      <p className="mt-2 text-[10px] md:text-xs font-medium tracking-[0.28em] text-purple-200">SMALL FINANCE BANK</p>
                      <p className="mt-5 text-xs uppercase tracking-[0.2em] text-white/60">Digital MSME Lending</p>
                    </div>
                  </div>
                )}
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-[0.18em] !text-purple-300 mb-2">{project.category}</p>
                <h3 className="text-xl font-semibold text-white mb-3">{project.title}</h3>
                <p className="!text-gray-300 text-sm leading-7 mb-5">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.stack.map((tech) => <span key={tech} className="!text-gray-300 text-xs bg-white/5 border border-white/10 rounded-full px-3 py-1">{tech}</span>)}
                </div>
                <div className="flex gap-4 text-sm font-medium">
                  {project.live && <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-purple-300 hover:text-white transition">{project.liveLabel || "View product"} <AiOutlineLink /></a>}
                  {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition">Source code <AiOutlineGithub /></a>}
                </div>
              </div>
            </article>
          ))}
        </div>
        {projects.length > 6 && <div className="text-center mt-10">
          <button type="button" onClick={() => setShowAll((value) => !value)} className="px-6 py-3 rounded-xl border border-purple-400/60 text-purple-200 hover:bg-purple-600 hover:text-white transition">
            {showAll ? "Show fewer projects" : "Show all projects"}
          </button>
        </div>}
      </Reveal>
    </section>
  );
};

export default Portfolio;
