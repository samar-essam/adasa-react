import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ currentPage = 1, totalPages = 5, onPageChange }) {
  const box = "grid size-10 place-items-center rounded-lg border text-sm cursor-pointer transition-colors";
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <nav className="mt-14 flex flex-col items-center gap-3" aria-label="الصفحات">
      <div className="flex gap-2">
        <button onClick={() => onPageChange?.(currentPage - 1)} disabled={currentPage === 1} aria-label="السابق" className={`${box} border-line bg-card disabled:opacity-40`}><ChevronRight size={18} /></button>
        {pages.map((p) => (
          <button key={p} onClick={() => onPageChange?.(p)} aria-current={p === currentPage ? "page" : undefined}
            className={`${box} ${p === currentPage ? "border-primary bg-primary text-white" : "border-line bg-card text-muted"}`}>{p}</button>
        ))}
        <button onClick={() => onPageChange?.(currentPage + 1)} disabled={currentPage === totalPages} aria-label="التالي" className={`${box} border-line bg-card disabled:opacity-40`}><ChevronLeft size={18} /></button>
      </div>
      <span className="text-xs text-muted">صفحة {currentPage} من {totalPages}</span>
    </nav>
  );
}
