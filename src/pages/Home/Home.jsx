import {
  ArrowLeft,
  Camera,
  Info,
  ChevronLeft,
  Star,
  Clock,
} from "lucide-react";
import data from "../../data/posts.json";
import PostCard from "../../components/PostCard";
import SectionHeading from "../../components/SectionHeading";
import Newsletter from "../../components/Newsletter";
import styles from "./Home.module.css";
import { formatDate } from "../../utils/helpers";
import { Link } from "react-router-dom";

const { posts, categories } = data;
const stats = [
  ["50+", "مقالة"],
  ["+10ألف", "قارئ"],
  ["4", "تصنيفات"],
  ["6", "كاتب"],
];

export default function Home() {
  const featured = posts.filter((p) => p.featured);
  const latest = posts.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className={`grid-bg ${styles.hero}`}>
        <div className="container-x">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-xs  text-white">
            <span className="size-1.5 rounded-full bg-primary" />{" "}
            <span className="size-1.5 rounded-full bg-primary" /> مرحباً بك في
            عدسة
          </span>
          <h1 className={styles.title}>
            اكتشف <em>فن</em>
            <br />
            التصوير الفوتوغرافي
          </h1>
          <p className="mx-auto max-w-xl text-lg text-muted">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="/blog"
              className="inline-flex items-center gap-2 rounded-3xl bg-primary px-6 py-3 font-bold hover:bg-primary-dark transition-colors"
            >
              استكشف المقالات <ArrowLeft size={16} />
            </a>
            <a
              href="/about"
              className="inline-flex items-center gap-2 rounded-3xl border border-line bg-card px-6 py-3 font-semibold"
            >
              <Info size={16} /> اعرف المزيد
            </a>
          </div>
          <div className={styles.stats}>
            {stats.map(([n, l]) => (
              <div key={l} className={styles.stat}>
                <strong>{n}</strong>
                <span>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* مقالات مختارة */}
      <section className="container-x py-16">
        <SectionHeading
          badge="مميز"
          title="مقالات مختارة"
          subtitle="محتوى منتقى لبدء رحلة تعلمك"
          action={
            <a
              href="/blog"
              className="inline-flex items-center gap-1 rounded-lg bg-primary px-4 py-2 text-sm font-bold"
            >
              عرض الكل <ChevronLeft size={14} />
            </a>
          }
        />
        <div className="grid gap-6">
          {featured.map((post) => (
            <article key={post.id} className={styles.featured}>
              <div className="relative">
                <img
                  src={post.image}
                  alt=""
                  loading="lazy"
                  className={styles.featuredImage}
                />{" "}
                <span className="absolute start-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-linear-to-r from-primary to-yellow-500 px-3 py-1 text-xs font-bold">
                  <Star size={12} fill="currentColor" /> مميز
                </span>
              </div>
              <div className={styles.featuredBody}>
                <div>
                  <div className="mb-4 flex items-center gap-3 text-xs text-muted">
                    <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-0.5 font-bold text-primary">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={14} />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="m-0 text-3xl font-extrabold leading-snug">
                    {post.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-muted">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="relative shrink-0">
                      <img
                        src={post.author.avatar}
                        alt=""
                        className="size-12 rounded-full object-cover ring-2 ring-[#262626] shadow-md"
                      />
                      <span className="absolute bottom-0 end-0 size-3.5 rounded-full border-2 border-card bg-primary" />
                    </span>
                    <span>
                      <b className="block text-sm">{post.author.name}</b>
                      <small className="text-xs text-muted">
                        {formatDate(post.date)}
                      </small>
                    </span>
                  </div>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-primary"
                  >
                    اقرأ المقال <ArrowLeft className="text-primary" size={18} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* التصنيفات */}
      <section className="container-x py-16">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-xs  text-white">
            <span className="size-1.5 rounded-full bg-primary" />{" "}
            <span className="size-1.5 rounded-full bg-primary" /> التصنيفات
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold m-0">
            استكشف حسب الموضوع
          </h2>
          <p className="text-muted mt-2">اعثر على محتوى مصمم حسب اهتماماتك</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <a key={c.name} href="/blog" className={styles.catCard}>
              <span className={styles.catIcon}>
                <Camera size={20} />
              </span>
              <h3 className="m-0 text-lg font-bold">{c.name}</h3>
              <span className="text-xs text-muted">{c.count} مقالة</span>
            </a>
          ))}
        </div>
      </section>

      {/* أحدث المقالات */}
      <section className="container-x py-16">
        <SectionHeading
          badge="الأحدث"
          title="أحدث المقالات"
          subtitle="محتوى جديد طازج من المطبعة"
          action={
            <a
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-bold text-primary"
            >
              <ArrowLeft size={14} /> عرض جميع المقالات
            </a>
          }
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latest.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <Newsletter />
    </>
  );
}
