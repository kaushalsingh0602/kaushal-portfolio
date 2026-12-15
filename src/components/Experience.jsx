import { motion } from "framer-motion";
import Reveal from "./Reveal";

const experiences = [
  {
    company: "Suryoday Small Finance Bank",
    role: "Deputy Manager",
    period: "July 2025 – Present",
    description: "Contributing to the development and delivery of digital banking products. Working across application features, API integrations and collaboration with business and engineering stakeholders to support customer-focused financial workflows.",
    tags: ["Banking technology", "Digital products", "Full-stack development"],
  },
  {
    company: "Kanmotech",
    role: "Software Developer",
    period: "November 2024 – June 2025",
    description: "Worked on digital solutions for MSME banking, including a React Native and Node.js application, a credit-approval portal and a lead-generation system. Contributed to API performance improvements and the development of a home-loan application.",
    tags: ["React Native", "Node.js", "MSME lending"],
  },
  {
    company: "M/s Alt-Pi Fintech Pvt. Ltd.",
    role: "Freelance Full-stack Developer",
    period: "September 2024 – Present (project-based)",
    description: "Built fintech products including the Nimbooo financial-management platform and Reward Bale rewards website. Contributed to application architecture, database modelling, API development, payment integrations and user-facing experiences.",
    tags: ["Next.js", "Node.js", "MongoDB", "MySQL"],
  },
  {
    company: "Reconnect Info Serve Private Limited",
    role: "Backend Developer",
    period: "February 2024 – July 2024",
    description: "Developed backend services for Fliker customer, restaurant and delivery-partner applications. Worked with Node.js, Express, MySQL and Firebase; supported AWS deployments and S3-based media storage, and built parts of the restaurant web interface with React.",
    tags: ["Node.js", "Firebase", "AWS S3", "React"],
  },
  {
    company: "Tech Teals",
    role: "Frontend Developer Intern",
    period: "February 2023 – June 2023",
    description: "Contributed to responsive web interfaces and interactive features, improving existing UI experiences and collaborating with designers to implement frontend enhancements.",
    tags: ["React", "JavaScript", "HTML & CSS"],
  },
];

const Experience = () => (
  <section className="px-6 py-16 max-w-[900px] mx-auto scroll-mt-24" id="experience">
    <div className="text-center mb-10">
      <p className="uppercase tracking-[0.25em] text-xs text-purple-300 mb-3">Career</p>
      <h2 className="text-3xl md:text-4xl text-gray-100 font-bold">Professional <span className="text-purple-400">experience</span></h2>
    </div>
    <div className="relative space-y-5">
      {experiences.map((experience, index) => (
        <Reveal key={experience.company}>
          <motion.article initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.04 }}
            className="border border-white/10 rounded-2xl p-6 md:p-7 bg-white/[0.04] hover:border-purple-500/40 transition">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
              <div><h3 className="text-xl font-semibold text-white">{experience.company}</h3><p className="!text-purple-300 text-sm font-medium">{experience.role}</p></div>
              <p className="!text-gray-400 text-sm whitespace-normal md:text-right">{experience.period}</p>
            </div>
            <p className="!text-gray-300 text-base leading-7 mt-4">{experience.description}</p>
            <div className="flex flex-wrap gap-2 mt-4">{experience.tags.map((tag) => <span key={tag} className="!text-gray-300 bg-white/5 border border-white/10 rounded-full px-3 py-1 text-xs">{tag}</span>)}</div>
          </motion.article>
        </Reveal>
      ))}
    </div>
  </section>
);

export default Experience;
