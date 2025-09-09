export default function ProjectCard({ p }) {
  // Defensive defaults so the UI never crashes
  const {
    title = "Untitled Project",
    image = "",
    github = "#",
    tags = [],
  } = p || {};

  return (
    <div className="glass rounded-3xl overflow-hidden transform transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      {/* Image area: keep full picture visible */}
      <div className="w-full h-56 flex items-center justify-center bg-white/70">
        {image ? (
          <img
            src={image}
            alt={title}
            className="max-h-full max-w-full object-contain"
            onError={(e) => {
              // If the image path is wrong, don't break the page
              e.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <div className="text-sm text-gray-400">No image</div>
        )}
      </div>

      <div className="p-6">
        {/* Title */}
        <h3 className="font-display font-semibold text-lg">{title}</h3>

        {/* Tags (safe) */}
        {Array.isArray(tags) && tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {tags.map((t, i) => (
              <span
                key={`${t}-${i}`}
                className="text-xs bg-gray-100 rounded-full px-2 py-1 text-gray-600"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {/* GitHub button */}
        <div className="mt-5">
          <a
            href={github || "#"}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold border border-gray-300 hover:bg-gray-50 transition"
          >
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
