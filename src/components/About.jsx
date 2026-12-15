import Reveal from "./Reveal";
import hero2 from "../assets/hero 2.png";
import { motion } from "framer-motion";

const highlights = [
  { value: "2024", label: "B.Tech · Computer Science" },
  { value: "FinTech", label: "Financial services domain" },
  { value: "Web + Mobile", label: "Product development" },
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
            I’m a software developer with a B.Tech in Computer Science and Engineering from Haldia Institute of Technology. My work spans frontend experiences, backend services and mobile applications, with a particular interest in financial technology and products that solve real customer problems.
          </p>
          <p className="text-base md:text-lg leading-8 mb-8">
            In my current role as Deputy Manager at Suryoday Small Finance Bank, I contribute to digital product development for banking workflows. Previously, I worked across fintech platforms and food-delivery products, building APIs, integrating services and delivering responsive interfaces.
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
