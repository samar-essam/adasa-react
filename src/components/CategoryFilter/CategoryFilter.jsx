export default function CategoryFilter({ categories = [], active, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="تصفية حسب التصنيف">
      {categories.map((name) => ( 
        <button
          key={name}
          onClick={() => onSelect?.(name)}
          aria-pressed={active === name}
          className={`rounded-lg border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
            active === name ? "border-primary bg-primary text-white" : "border-line bg-card text-muted hover:text-white"
          }`}
        >
          {name}
        </button>
      ))}
    </div>
  );
}
