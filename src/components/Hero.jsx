import hero1 from "../assets/hero 1.png";
import { TypeAnimation } from "react-type-animation";
import ShinyEffect from "./ShinyEffect";
import { AiOutlineGithub, AiOutlineLinkedin } from "react-icons/ai";
import {
  DiCss3, DiHtml5, DiJavascript1, DiNodejsSmall, DiReact, DiMongodb, DiMysql,
} from "react-icons/di";
import { SiExpress, SiNextdotjs, SiTypescript } from "react-icons/si";
import { motion } from "framer-motion";

const Hero = () => (
  <section className="mt-24 max-w-[1200px] mx-auto px-6 relative" id="home">
    <div className="grid md:grid-cols-2 place-items-center gap-10 min-h-[65vh]">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="z-10"
      >
        <p className="uppercase tracking-[0.28em] text-sm text-purple-300 mb-5">Full-stack engineer · FinTech · Digital products</p>
        <TypeAnimation
          sequence={["Building reliable web applications", 1800, "Engineering useful digital experiences", 1800, "Connecting product thinking with clean code", 1800]}
          speed={48}
          repeat={Infinity}
          className="font-semibold text-gray-300 text-xl md:text-3xl mb-4 block"
        />
        <h1 className="text-gray-100 text-5xl md:text-7xl font-bold tracking-tight mb-6">
          Hi, I’m <span className="text-purple-400">Kaushal Singh.</span>
        </h1>
        <p className="text-gray-300 max-w-[600px] text-lg md:text-xl mb-8">
          Software developer focused on full-stack web and mobile applications. I work across React, Next.js, React Native and Node.js, with experience building digital products for financial services and customer-facing platforms.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <motion.a
            whileHover={{ scale: 1.04 }}
            href="https://drive.google.com/file/d/1kZVZ7MwYnCqZbLGxZxmgG6MNzOvWjGzH/view?usp=drive_link"
            target="_blank" rel="noreferrer"
            className="font-semibold text-white px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 transition"
          >View résumé</motion.a>
          <a href="#portfolio" className="font-semibold text-gray-200 px-6 py-3 rounded-xl border border-gray-600 hover:border-purple-400 transition">Explore projects</a>
          <div className="flex gap-5 text-3xl text-purple-300">
            <a aria-label="GitHub profile" target="_blank" rel="noreferrer" href="https://github.com/kaushalsingh0602"><AiOutlineGithub /></a>
            <a aria-label="LinkedIn profile" target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/kaushal-singh-2a2b8722a/"><AiOutlineLinkedin /></a>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 mt-10 text-sm text-gray-300">
          {["React & Next.js", "React Native", "Node.js & Express", "MongoDB & SQL", "AWS & Firebase"].map((item) =>
            <span key={item} className="!text-gray-200 border border-white/10 bg-white/5 rounded-full px-4 py-2">{item}</span>
          )}
        </div>
      </motion.div>
      <motion.img
        src={hero1} alt="Abstract developer illustration"
        className="w-[280px] md:w-[430px] drop-shadow-2xl"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      />
    </div>
    <div className="border-y border-white/10 py-8 mt-12">
      <p className="text-center text-xs uppercase tracking-[0.3em] text-gray-500 mb-6">Technologies I work with</p>
      <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-5 text-4xl md:text-5xl text-gray-400">
        <DiHtml5 /><DiCss3 /><DiJavascript1 /><SiTypescript /><DiReact /><SiNextdotjs /><DiNodejsSmall /><SiExpress /><DiMongodb /><DiMysql />
      </div>
    </div>
    <div className="absolute inset-0 hidden md:block pointer-events-none"><ShinyEffect left={0} top={0} size={1200} /></div>
  </section>
);

export default Hero;
