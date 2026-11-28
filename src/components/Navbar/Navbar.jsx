import { Aperture, Search } from "lucide-react";
import styles from "./Navbar.module.css";
import { Link, NavLink } from "react-router-dom";
import logo from "../../assets/images/logo.png";

const links = [
  { to: "/", label: "الرئيسية", exact: true },
  { to: "/blog", label: "المدونة" },
  { to: "/about", label: "من نحن" },
];

export default function Navbar() {
  return (
    <>
    <header className={styles.header}>
      <div className={`container-x ${styles.inner}`}>
        <NavLink to="/" className={styles.logo}>
          <div class="relative w-12 h-12 rounded-xl overflow-hidden group-hover:scale-105 transition-all duration-300">
            <img alt="Photography Logo" class="w-full h-full object-cover" src={logo} />
          </div>
          <span>
            <span className={styles.logoName}>عدسة</span>
            <span className={styles.logoTag}>عالم التصوير الفوتوغرافي</span>
          </span>
        </NavLink>

        <nav className={styles.nav} aria-label="التنقل الرئيسي">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `${styles.link} ${isActive ? styles.active : ""}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <button className={styles.iconBtn} aria-label="بحث">
            <Search size={18} />
          </button>
          <Link to="/blog" className={styles.cta}>
            ابدأ القراءة
          </Link>
        </div>
      </div>
    </header>
    </>
  );
}
