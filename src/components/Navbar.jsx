import { useState } from "react";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { Link } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  ["About", "aboutme"], ["Skills", "skills"], ["Projects", "portfolio"],
  ["Experience", "experience"], ["Certifications", "certification"], ["Contact", "contact"],
];

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const closeNav = () => setNav(false);
  const NavLink = ({ label, to, onClick }) => (
    <Link to={to} onClick={onClick} smooth offset={-80} duration={500} className="cursor-pointer hover:text-purple-300 transition">{label}</Link>
  );

  return (
    <header className="fixed top-0 left-0 w-full bg-[#120b1c]/85 backdrop-blur-xl border-b border-white/5 z-50">
      <nav className="max-w-[1250px] mx-auto flex justify-between items-center px-6 md:px-10 h-20 text-gray-200">
        <a href="#home" className="font-bold tracking-tight text-xl">Kaushal<span className="text-purple-400">.</span></a>
        <div className="hidden md:flex items-center gap-7 text-sm">
          {links.map(([label, to]) => <NavLink key={to} label={label} to={to} />)}
        </div>
        <button type="button" aria-label={nav ? "Close navigation" : "Open navigation"} aria-expanded={nav} onClick={() => setNav(!nav)} className="md:hidden text-2xl z-[60]">
          {nav ? <AiOutlineClose /> : <AiOutlineMenu />}
        </button>
        <AnimatePresence>
          {nav && <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="absolute top-20 left-0 w-full bg-[#120b1c] border-b border-white/10 p-8 md:hidden">
            <div className="flex flex-col items-center gap-6 text-lg">{links.map(([label, to]) => <NavLink key={to} label={label} to={to} onClick={closeNav} />)}</div>
          </motion.div>}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Navbar;
