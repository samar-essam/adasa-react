import { Search } from "lucide-react";

export default function SearchBar({ value, onChange }) {
  console.log(value , onChange);
  return (
    <label className="relative block w-full md:w-80">
      <Search size={18} className="absolute top-1/2 -translate-y-1/2 start-4 text-muted" />
      <input
        type="search"
        value={value}
        onChange={onChange}
        placeholder="ابحث في المقالات..."
        className="w-full rounded-xl border border-line bg-card py-3 ps-11 pe-4 text-sm"
      />
    </label>
  );
}
