export default function SectionHeading({ badge, title, subtitle, action }) {
  return ( 
    <div className="mb-10">
      <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-4 py-1 text-xs text-primary mb-4">
        {badge}<span className="size-1.5 rounded-full bg-primary" />
      </span>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold m-0">{title}</h2>
          {subtitle && <p className="text-muted mt-2 mb-0">{subtitle}</p>}
        </div>
        {action}
      </div>
    </div>
  );
}
