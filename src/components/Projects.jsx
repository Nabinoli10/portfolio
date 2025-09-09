import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";

import pizza from "../assets/pizza.jpg";
import td from "../assets/Td.jpg";
import weather from "../assets/weather.jpg";

const projects = [
  {
    title: "Pizza Ordering App",
    image: pizza,
    github: "https://github.com/Nabinoli10/Pizza-order",
    tags: ["React", "UI"],
  },
  {
    title: "Banking Website",
    image: td,
    github: "https://github.com/Nabinoli10/TD-bank",
    tags: ["React", "Database"],
  },
  {
    title: "Weather App",
    image: weather,
    github: "https://github.com/Nabinoli10/weather",
    tags: ["API", "UI"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section bg-gray-50/50">
      <div className="container-std">
        <SectionHeading kicker="Browse my recent">Projects</SectionHeading>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
