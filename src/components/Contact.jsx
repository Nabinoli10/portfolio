import SectionHeading from "./SectionHeading";
const EMAIL = "nabinoli8695@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/oli-nabin/";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container-std">
        <SectionHeading kicker="Get in touch">Contact Me</SectionHeading>
        <div className="rounded-3xl border border-gray-100 shadow-sm bg-white p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-lg">📧 {EMAIL}</p>
          <a href={LINKEDIN} target="_blank" rel="noreferrer noopener"
             className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 shadow">
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
