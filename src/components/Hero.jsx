import nabin from "../assets/nabin.jpg";

export default function Hero() {
  return (
    <section id="hero" className="section">
      <div className="container-std grid md:grid-cols-2 items-center gap-12">
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-blue-200 via-blue-400 to-blue-600 blur-2xl opacity-50" />
            <img src={nabin} alt="Nabin Oli"
                 className="relative rounded-full w-64 h-64 object-cover ring-8 ring-white shadow-xl" />
          </div>
        </div>

        <div>
          <p className="uppercase tracking-widest text-blue-700 font-semibold mb-2">Frontend Developer</p>
          <h1 className="text-4xl md:text-5xl font-display font-extrabold leading-tight">
            Hi, I’m <span className="text-blue-700">Nabin Oli</span>
          </h1>
          <p className="mt-4 text-gray-500 max-w-xl">
            I build fast, clean interfaces with React and modern CSS.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 shadow" href="#projects">View Projects</a>
            <a className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold border" href="mailto:nabinoli8695@gmail.com">Email Me</a>
            <a className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold border" href="https://www.linkedin.com/in/oli-nabin/" target="_blank" rel="noreferrer noopener">LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  );
}
