import { motion } from "framer-motion";
import Reveal from "./Reveal";

const experiences = [
  {
    company: "Suryoday Small Finance Bank",
    role: "Deputy Manager",
    period: "July 2025 – Present",
    description: "Building digital products for the bank’s MSME lending business. Built an SDK from scratch and integrated it into existing MSME applications, contributing to a 40× increase in customer acquisition. Also developed a Credit Approval Web Portal, an MSME Lead Generation Portal and an MSME TAT Report Portal (React.js, Node.js) for management to track team efficiency, application turnaround times and performance analytics.",
    tags: ["React Native", "React.js", "Node.js", "Express.js", "MySQL", "SDK Development"],
  },
  {
    company: "Kanmotech",
    role: "Software Developer",
    period: "November 2024 – June 2025",
    description: "Worked as a vendor engineer deployed at Suryoday Small Finance Bank. Developed the MSME mobile application using React Native and Node.js, optimized API performance by reducing response time by 30 seconds, and contributed to a 20× increase in customer acquisition. Also developed a Home Loan Lead Generation Portal with eligibility checks, market evaluation and backend API integration.",
    tags: ["React Native", "React.js", "Node.js", "Express.js", "MySQL"],
  },
  {
    company: "M/s Alt-Pi Fintech Pvt. Ltd.",
    role: "Freelance Full-stack Developer",
    period: "September 2024 – November 2024",
    description: "Designed and developed Reward Bale, a rewards-based platform, and Nimbooo, a financial management system with secure payment integration. Led system architecture, database modelling and API integrations, building RESTful services for client-server communication.",
    tags: ["Next.js", "React.js", "Node.js", "Express.js", "MongoDB", "MySQL"],
  },
];

const Experience = () => (
  <section className="px-6 py-16 max-w-[950px] mx-auto scroll-mt-24" id="experience">
    <div className="text-center mb-10">
      <p className="uppercase tracking-[0.25em] text-xs text-purple-300 mb-3">Career</p>
      <h2 className="text-3xl md:text-4xl text-gray-100 font-bold">Professional <span className="text-purple-400">experience</span></h2>
    </div>
    <div className="space-y-5">
      {experiences.map((experience, index) => (
        <Reveal key={experience.company}>
          <motion.article initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.05 }}
            className="border border-white/10 rounded-2xl p-6 md:p-7 bg-white/[0.04] hover:border-purple-500/40 transition">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
              <div><h3 className="text-xl font-semibold text-white">{experience.company}</h3><p className="!text-purple-300 text-sm font-medium">{experience.role}</p></div>
              <p className="!text-gray-400 text-sm md:text-right">{experience.period}</p>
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
