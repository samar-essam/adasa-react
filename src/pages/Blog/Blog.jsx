import data from "../../data/posts.json";
import PostCard from "../../components/PostCard";
import SearchBar from "../../components/SearchBar";
import CategoryFilter from "../../components/CategoryFilter";
import ViewToggle from "../../components/ViewToggle";
import Pagination from "../../components/Pagination";
import { useState } from "react";

const { posts, categories } = data;

export default function Blog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("جميع المقالات");
  const [view, setView] = useState("grid");



  // handel Search input change
  function handelSearchChange(e) {
    setSearch(e.target.value);
  }

  // handel Category select change
  function handleCategorySelect(name) {
    setCategory(name);
  }

  // handel View toggle change
  function handleViewChange(newView) {
    setView(newView);
  }

  function handlePageChange(newPage) {
    setPage(newPage);
  }
 

  // search + category filter
  const visible = posts.filter((post) => {
    const isSearchMatch =
      post.title.includes(search) || post.excerpt.includes(search);
    const isCategoryMatch =
      category === "جميع المقالات" || post.category === category;
    return isSearchMatch && isCategoryMatch;
  }); 

  return (
    <>
      <section className="grid-bg py-20 text-center">
        <div className="container-x">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-4 py-1 text-xs text-primary">
            مدونتنا
            <span className="size-1.5 rounded-full bg-primary" />
          </span>
          <h1 className="mt-6 mb-3 text-4xl md:text-6xl font-extrabold">
            استكشف <span className="text-primary">مقالاتنا</span>
          </h1>
          <p className="text-lg text-muted m-0">
            اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
          </p>
        </div>
      </section>

      <div className="border-y border-line">
        <div className="container-x flex flex-col gap-4 py-5 md:flex-row md:items-center md:justify-between">
          <SearchBar value={search} onChange={handelSearchChange} />
          <CategoryFilter
            categories={["جميع المقالات", ...categories.map((c) => c.name)]}
            active={category}
            onSelect={handleCategorySelect}
          />
        </div>
      </div>

      <section className="container-x py-12">
        <div className="mb-6 flex items-center justify-between">
          <span className="text-sm text-muted">
            عرض <b className="text-white">{visible.length}</b> مقالات
          </span>
          <ViewToggle view={view} onChange={handleViewChange} />
        </div>

        {visible.length === 0 ? (
          <p className="py-20 text-center text-muted">
            لا توجد مقالات مطابقة. جرّب كلمة بحث أو تصنيفاً آخر.
          </p>
        ) : (
          <div
            className={
              view === "grid"
                ? "grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                : "grid gap-6"
            }
          >
            {visible.map((post) => (
              <PostCard key={post.id} post={post} view={view} />
            ))}
          </div>
        )}

        <Pagination  />
      </section>
    </>
  );
}
