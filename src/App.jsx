import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen site-gradient">
      {/* dotted grid + noise overlays */}
      <div className="pointer-events-none absolute inset-0 bg-grid"></div>
      <div className="pointer-events-none absolute inset-0 bg-noise"></div>

      <Navbar />
      <main className="relative">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
