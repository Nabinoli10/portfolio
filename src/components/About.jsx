import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="section bg-gray-50">
      <div className="container-std">
        <SectionHeading kicker="Get to know me">About Me</SectionHeading>
        <div className="grid md:grid-cols-3 gap-8 items-start">
          <div className="rounded-3xl border border-gray-100 shadow-sm bg-white p-6 text-center">
            <p className="text-sm text-gray-500">Experience</p>
            <p className="text-xl font-display font-bold mt-1">1+ year</p>
            <p className="text-gray-500">Web Development</p>
          </div>
          <div className="rounded-3xl border border-gray-100 shadow-sm bg-white p-6 text-center">
            <p className="text-sm text-gray-500">Education</p>
            <p className="text-xl font-display font-bold mt-1">Diploma</p>
            <p className="text-gray-500">Computer Programming</p>
          </div>
          <div className="rounded-3xl border border-gray-100 shadow-sm bg-white p-6 text-center">
            <p className="text-sm text-gray-500">Focus</p>
            <p className="text-xl font-display font-bold mt-1">React + UI</p>
            <p className="text-gray-500">Animations, performance, DX</p>
          </div>
        </div>
      <p className="mt-8 leading-relaxed text-lg md:text-base">
  I enjoy shipping <strong>clean, practical</strong> UIs—pizza ordering, banking, and weather apps included. 
  My focus is on building user-friendly, responsive designs that not only look good but also perform smoothly. 
  I love experimenting with animations, modern frameworks, and best practices to make every project more polished 
  and impactful. Always curious and eager to learn, I aim to deliver solutions that are simple, scalable, and enjoyable to use.
</p>

      </div>
    </section>
  );
}
