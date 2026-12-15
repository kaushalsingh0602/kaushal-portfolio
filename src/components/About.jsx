import Reveal from "./Reveal";
import hero2 from "../assets/hero 2.png";
import { motion } from "framer-motion";

const highlights = [
  { value: "2+ years", label: "Full-stack development" },
  { value: "40×", label: "Customer acquisition impact" },
  { value: "8.47 / 10", label: "B.Tech CGPA" },
];

const About = () => (
  <section className="px-6 max-w-[1100px] mx-auto my-20 scroll-mt-24" id="aboutme">
    <Reveal>
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.img src={hero2} alt="Digital technology illustration" className="w-[280px] md:w-[420px] mx-auto"
          initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }} />
        <div className="text-gray-300">
          <p className="uppercase tracking-[0.25em] text-xs text-purple-300 mb-3">A little about me</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-100 mb-6">Engineering products with <span className="text-purple-400">purpose.</span></h2>
          <p className="text-base md:text-lg leading-8 mb-5">
            I’m a full-stack developer with 2+ years of experience building production FinTech and banking applications. My work spans React.js, React Native, Node.js, Express.js and MySQL, with a focus on reliable APIs, customer-facing workflows and practical product delivery.
          </p>
          <p className="text-base md:text-lg leading-8 mb-5">
            At Suryoday Small Finance Bank, I build digital solutions for the MSME lending business, including a customer-acquisition SDK, credit approval and lead-generation portals, and a management reporting dashboard. I enjoy taking ideas from database design and API development through to polished web and mobile experiences.
          </p>
          <p className="text-sm text-gray-400 leading-7 mb-8">
            B.Tech, Computer Science and Engineering · Haldia Institute of Technology · 2020–2024
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {highlights.map((item) => <div key={item.value} className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="!text-purple-300 font-bold text-lg">{item.value}</p><p className="!text-gray-400 text-xs leading-5">{item.label}</p>
            </div>)}
          </div>
        </div>
      </div>
    </Reveal>
  </section>
);

export default About;
