import { Linkedin } from "lucide-react";
const LINKEDIN = "https://www.linkedin.com/in/oli-nabin/";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-100">
      <nav className="container-std flex items-center justify-between h-16">
        <a href="#hero" className="font-display text-xl font-bold">Nabin Oli</a>
        <ul className="hidden md:flex items-center gap-8 font-medium">
          <li><a className="hover:text-blue-700" href="#about">About</a></li>
          <li><a className="hover:text-blue-700" href="#experience">Experience</a></li>
          <li><a className="hover:text-blue-700" href="#projects">Projects</a></li>
          <li><a className="hover:text-blue-700" href="#contact">Contact</a></li>
        </ul>
        <a href={LINKEDIN} target="_blank" rel="noreferrer noopener"
           className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold border hover:border-gray-300">
          <Linkedin size={18} /> LinkedIn
        </a>
      </nav>
    </header>
  );
}
