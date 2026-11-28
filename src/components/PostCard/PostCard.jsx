import { ChevronLeft, Clock } from "lucide-react";
import { formatDate } from "../../utils/helpers";
import styles from "./PostCard.module.css";

export default function PostCard({ post, view = "grid" }) {
  return (
    <article className={`${styles.card} ${view === "list" ? styles.list : ""}`}>
      <a href={`/blog/${post.slug}`} className={styles.media} tabIndex={-1} aria-hidden="true">
        <img src={post.image} alt="" loading="lazy" />
        <span className={styles.badge}>{post.category}</span>
      </a>
      <div className={styles.body}>
        <div className={styles.meta}>
          <span className="inline-flex items-center gap-1"><Clock size={13} />{post.readTime}</span>
          <span>•</span>
          <span>{formatDate(post.date)}</span>
        </div>
        <h3 className={styles.title}><a href={`/blog/${post.slug}`}>{post.title}</a></h3>
        <p className={styles.excerpt}>{post.excerpt}</p>
        <div className={styles.footer}>
          <div className={styles.author}>
            <img src={post.author.avatar} alt="" />
            <span>
              <span className={styles.authorName}>{post.author.name}</span>
              <span className={styles.authorRole}>{post.author.role}</span>
            </span>
          </div>
          <a href={`/blog/${post.slug}`} className={styles.arrow} aria-label="اقرأ المقال"><ChevronLeft size={16} /></a>
        </div>
      </div>
    </article>
  );
}
