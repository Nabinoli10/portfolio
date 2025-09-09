import SectionHeading from "./SectionHeading";
import { motion } from "framer-motion";

const skillsLeft = [
  { label: "HTML", level: "Experienced" },
  { label: "CSS", level: "Experienced" },
  { label: "JavaScript", level: "Experienced" },
  { label: "SASS", level: "Intermediate" },
  { label: "TypeScript", level: "Basic" },
  { label: "Material UI", level: "Basic" },
];

const skillsRight = [
  { label: "PostgreSQL", level: "Basic" },
  { label: "Node.js", level: "Basic" },
  { label: "Express.js", level: "Basic" },
  { label: "Git", level: "Intermediate" },
];

const container = {
  hidden: { opacity: 0, y: 8 },
  show: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.06, duration: 0.4, ease: "easeOut" },
  },
};

const item = {
  hidden: { opacity: 0, y: 8 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

function PillList({ items }) {
  return (
    <motion.ul
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="grid gap-4"
    >
      {items.map((s) => (
        <motion.li
          key={s.label}
          variants={item}
          className="pill flex items-center justify-between"
        >
          <span className="font-medium">{s.label}</span>
          <span className="subtle">{s.level}</span>
        </motion.li>
      ))}
    </motion.ul>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-std">
        <SectionHeading kicker="Explore my">Experience</SectionHeading>

        <div className="grid lg:grid-cols-2 gap-10">
          <div className="space-y-4">
            <h3 className="font-display text-xl font-semibold">Web Development</h3>
            <PillList items={skillsLeft} />
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-xl font-semibold">Frontend & Tools</h3>
            <PillList items={skillsRight} />
          </div>
        </div>
      </div>
    </section>
  );
}
