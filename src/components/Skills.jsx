import Reveal from "./Reveal";

const groups = [
  {
    category: "Frontend & Mobile",
    description: "Responsive web and cross-platform application development",
    technologies: ["React.js", "React Native", "Next.js", "JavaScript (ES6+)", "TypeScript", "C++", "Redux", "Context API", "Bootstrap", "HTML5", "CSS3"],
  },
  {
    category: "Backend & APIs",
    description: "Service development, integrations and application security",
    technologies: ["Node.js", "Express.js", "RESTful APIs", "JWT Authentication", "SDK Development", "Payment Gateway Integration"],
  },
  {
    category: "Data, Cloud & Tools",
    description: "Data persistence, infrastructure and third-party services",
    technologies: ["MySQL", "MongoDB", "AWS", "Firebase", "Redis", "Kafka", "Google Maps API", "Git & GitHub", "Android Studio", "VS Code"],
  },
];

const Skills = () => (
  <section className="max-w-[1100px] mx-auto px-6 py-16 text-gray-200 scroll-mt-24" id="skills">
    <Reveal>
      <div className="text-center mb-10">
        <p className="uppercase tracking-[0.25em] text-xs text-purple-300 mb-3">Capabilities</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-3">Technical <span className="text-purple-400">toolkit</span></h2>
        <p className="text-gray-400 text-base">A practical stack for building and integrating digital products.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-5">
        {groups.map((group) => <article key={group.category} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 hover:border-purple-500/50 transition">
          <h3 className="text-xl font-semibold text-white mb-1">{group.category}</h3>
          <p className="text-sm text-gray-500 mb-6">{group.description}</p>
          <div className="flex flex-wrap gap-2">
            {group.technologies.map((tech) => <span key={tech} className="!text-gray-300 text-xs bg-white/5 border border-white/10 rounded-full px-3 py-2">{tech}</span>)}
          </div>
        </article>)}
      </div>
    </Reveal>
  </section>
);

export default Skills;
