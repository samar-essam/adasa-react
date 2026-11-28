import {
  Calendar,
  Camera,
  ChevronLeft,
  Clock,
  Home,
  Link2,
  List,
  Mail,
  Tag,
  Share2,
  ArrowLeft,
  Images,
} from "lucide-react";
import data from "../../data/posts.json";
import PostCard from "../../components/PostCard";
import { formatDate, parseContent } from "../../utils/helpers";
import styles from "./BlogDetails.module.css";
import { useParams } from "react-router-dom";

export default function BlogDetails() {
  const { slug } = useParams();
  const post = data.posts.find((p) => p.slug === slug);
  const related = data.posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const { intro, sections } = parseContent(post.content);

  return (
    <>
      {/* Hero */}
      <section
        className={styles.hero}
        style={{ backgroundImage: `url(${post.image})` }}
      >
        <div className="container-x">
          <nav
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-card/80 px-4 py-1.5 text-xs text-muted"
            aria-label="مسار التنقل"
          >
            <a href="/">
              <Home size={14} />
            </a>
            <ChevronLeft size={12} />
            <a href="/blog">المدونة</a>
            <ChevronLeft size={12} />
            <span className="text-primary">{post.category}</span>
          </nav>
          <div className="mb-4 flex flex-wrap items-center gap-4 text-sm text-muted">
            <span className="rounded-full bg-primary px-4 py-1 text-xs font-bold text-white">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar size={14} />
              {formatDate(post.date)}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock size={14} />
              {post.readTime}
            </span>
          </div>
          <h1 className="m-0 max-w-3xl text-3xl font-extrabold leading-tight md:text-5xl">
            {post.title}
          </h1>
          <div className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-line bg-card/80 p-3 pe-5">
            <img
              src={post.author.avatar}
              alt=""
              className="size-12 rounded-full object-cover"
            />
            <span>
              <b className="block">{post.author.name}</b>
              <small className="text-muted">{post.author.role}</small>
            </span>
          </div>
        </div>
      </section>

      {/* Body */}
      <div className={`container-x mt-10 ${styles.layout}`}>
        <article>
          <p className={styles.quote}>{post.excerpt}</p>
          {intro.map((t, i) => (
            <p key={i} className={styles.p}>
              {t}
            </p>
          ))}
          {sections.map((s, i) => (
            <section key={s.title}>
              <h2 id={`section-${i + 1}`} className={styles.h2}>
                <span>
                  <Camera size={18} />
                </span>
                {s.title}
              </h2>
              {s.paragraphs.map((t, j) => (
                <p key={j} className={styles.p}>
                  {t}
                </p>
              ))}
            </section>
          ))}

          <div className={`${styles.panel} mt-10`}>
            <h3 className="mb-4 mt-0 flex items-center gap-3 text-base font-bold">
              <span className="grid size-9 place-items-center rounded-lg bg-primary/15 text-primary">
                <Tag size={16} />
              </span>
              الوسوم
            </h3>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <span key={t} className={styles.tag}>
                  #{t}
                </span>
              ))}
            </div>
          </div>

          <div
            className={`${styles.panel} mt-4 flex items-center justify-between`}
          >
            <h3 className="m-0 flex items-center gap-3 text-base font-bold">
              <span className="grid size-9 place-items-center rounded-lg bg-primary/15 text-primary">
                <Share2 size={16} />
              </span>
              شارك المقال
            </h3>
            <button
              className="grid size-10 place-items-center rounded-lg border border-line text-muted cursor-pointer"
              aria-label="نسخ الرابط"
            >
              <Link2 size={16} />
            </button>
          </div>

          <div className={`${styles.panel} mt-4 flex items-center gap-5`}>
            <img
              src={post.author.avatar}
              alt=""
              className="size-20 rounded-xl object-cover border-2 border-primary/50"
            />
            <div>
              <small className="text-primary">كاتب المقال</small>
              <h3 className="m-0 text-xl font-extrabold">{post.author.name}</h3>
              <span className="text-sm text-muted">{post.author.role}</span>
            </div>
          </div>
        </article>

        {/* Sidebar */}
        <aside className={styles.aside}>
          <div className={styles.panel}>
            <h3 className="mb-4 mt-0 flex items-center justify-between text-base font-bold">
              محتويات المقال
              <span className="grid size-9 place-items-center rounded-lg bg-primary/15 text-primary">
                <List size={16} />
              </span>
            </h3>
            <ol className="m-0 grid list-none gap-3 p-0 text-sm text-muted">
              {sections.map((s, i) => (
                <li key={s.title}>
                  <a
                    href={`#section-${i + 1}`}
                    className="flex items-center justify-between hover:text-white"
                  >
                    {s.title}
                    <span className="grid size-6 place-items-center rounded-md bg-bg text-xs">
                      {i + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
          <div
            className={`${styles.panel} grid grid-cols-2 gap-3 text-center text-sm`}
          >
            <div className="rounded-xl bg-bg p-3">
              <Clock className="mx-auto mb-1 text-primary" size={18} />
              <b>{post.readTime.split(" ").slice(0, 2).join(" ")}</b>
              <small className="block text-muted">وقت القراءة</small>
            </div>
            <div className="rounded-xl bg-bg p-3">
              <Calendar className="mx-auto mb-1 text-primary" size={18} />
              <b>{formatDate(post.date).split(" ").slice(0, 2).join(" ")}</b>
              <small className="block text-muted">تاريخ النشر</small>
            </div>
          </div>
          <div className={`${styles.panel} border-primary/30 text-center`}>
            <span className="mx-auto mb-3 grid size-11 place-items-center rounded-xl bg-primary">
              <Mail size={20} />
            </span>
            <h3 className="m-0 text-base font-bold">لا تفوّت جديدنا</h3>
            <p className="my-2 text-xs text-muted">
              اشترك للحصول على أحدث المقالات
            </p>
            <a
              href="/blog"
              className="block rounded-lg bg-primary py-2.5 text-sm font-bold"
            >
              تصفح المزيد
            </a>
          </div>
        </aside>
      </div>

      {/* Related */}
      <section className="container-x mt-16 border-t border-line pt-12">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="m-0 flex items-center gap-3 text-2xl font-extrabold">
            <span className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary">
              <Images size={20} />
            </span>
            مقالات قد تعجبك
          </h2>
          <a
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-primary"
          >
            <ArrowLeft size={14} /> عرض الكل
          </a>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </div>
      </section>
    </>
  );
}
