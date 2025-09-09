export default function SectionHeading({ children, kicker }) {
  return (
    <div className="text-center mb-12">
      {kicker && <p className="uppercase text-xs tracking-[0.2em] text-blue-700 font-semibold mb-2">{kicker}</p>}
      <h2 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight">{children}</h2>
    </div>
  );
}
