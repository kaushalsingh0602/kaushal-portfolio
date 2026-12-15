import { FaGithubSquare, FaLinkedin } from "react-icons/fa";

const Footer = () => (
  <footer className="max-w-[1250px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-5 px-6 py-10 mt-10 border-t border-white/10 text-sm">
    <div className="space-y-2 text-center sm:text-left">
      <h3 className="text-xl text-gray-100 font-semibold">Kaushal Singh</h3>
      <p className="!text-gray-500 text-sm">Full-stack software developer · India</p>
      <div className="flex justify-center sm:justify-start gap-4 text-2xl text-gray-400">
        <a aria-label="GitHub" href="https://github.com/kaushalsingh0602"><FaGithubSquare /></a>
        <a aria-label="LinkedIn" href="https://www.linkedin.com/in/kaushal-singh-2a2b8722a/"><FaLinkedin /></a>
      </div>
    </div>
    <p className="!text-gray-500 text-sm">© {new Date().getFullYear()} Kaushal Singh. Built with React.</p>
  </footer>
);

export default Footer;
