import {
  DiHtml5, DiCss3, DiSass, DiBootstrap, DiJavascript1, DiReact,
  DiNodejsSmall, DiMongodb, DiGithubBadge, DiMysql,
} from "react-icons/di";
import Reveal from "./Reveal";
import { SiExpress, SiNextdotjs, SiTypescript, SiPostgresql, SiAmazonaws, SiFirebase, SiRedux } from "react-icons/si";
import { FaReact } from "react-icons/fa6";

const skills = [
  { category: "Frontend", description: "Accessible, responsive user interfaces", technologies: [
    { name: "React.js", icon: <DiReact /> }, { name: "Next.js", icon: <SiNextdotjs /> },
    { name: "React Native", icon: <FaReact /> }, { name: "JavaScript", icon: <DiJavascript1 /> },
    { name: "TypeScript", icon: <SiTypescript /> }, { name: "HTML & CSS", icon: <DiHtml5 /> },
    { name: "Tailwind / Bootstrap", icon: <DiBootstrap /> }, { name: "Redux Toolkit", icon: <SiRedux /> },
  ]},
  { category: "Backend & APIs", description: "Reliable services and integrations", technologies: [
    { name: "Node.js", icon: <DiNodejsSmall /> }, { name: "Express.js", icon: <SiExpress /> },
    { name: "NestJS", icon: <DiNodejsSmall /> }, { name: "REST APIs", icon: <DiNodejsSmall /> },
    { name: "JWT & Authentication", icon: <DiNodejsSmall /> }, { name: "Firebase", icon: <SiFirebase /> },
  ]},
  { category: "Data & Cloud", description: "Persistence, storage and delivery", technologies: [
    { name: "MongoDB", icon: <DiMongodb /> }, { name: "MySQL", icon: <DiMysql /> },
    { name: "PostgreSQL", icon: <SiPostgresql /> }, { name: "AWS S3", icon: <SiAmazonaws /> },
    { name: "Git & GitHub", icon: <DiGithubBadge /> },
  ]},
];

const Skills = () => (
  <section className="max-w-[1050px] mx-auto px-6 py-16 text-gray-200 scroll-mt-24" id="skills">
    <Reveal>
      <div className="text-center mb-10">
        <p className="uppercase tracking-[0.25em] text-xs text-purple-300 mb-3">Capabilities</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-3">Technical <span className="text-purple-400">toolkit</span></h2>
        <p className="text-gray-400 text-base">Tools I use to design, build and ship digital products.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-5">
        {skills.map((group) => <article key={group.category} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 hover:border-purple-500/50 transition">
          <h3 className="text-xl font-semibold text-white mb-1">{group.category}</h3>
          <p className="text-sm text-gray-500 mb-6">{group.description}</p>
          <div className="grid grid-cols-2 gap-x-3 gap-y-4">
            {group.technologies.map((tech) => <div key={tech.name} className="flex items-center gap-2 text-sm text-gray-300">
              <span className="!text-purple-300 text-xl">{tech.icon}</span><span className="!text-gray-300">{tech.name}</span>
            </div>)}
          </div>
        </article>)}
      </div>
    </Reveal>
  </section>
);

export default Skills;
