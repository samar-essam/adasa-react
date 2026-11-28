import { Youtube, Linkedin, Github, Twitter } from "lucide-react";
import data from "../../data/posts.json";

const { siteInfo, categories } = data;
const social = [
  [Youtube, siteInfo.social.youtube, "يوتيوب"],
  [Linkedin, siteInfo.social.linkedin, "لينكدإن"],
  [Github, siteInfo.social.github, "جيت هاب"],
  [Twitter, siteInfo.social.twitter, "تويتر"],
];

function Col({ title, children }) {
  return (
    <div>
      <h4 className="flex items-center gap-3 font-bold mb-5">
        {title}<span className="h-px w-8 bg-primary" />
      </h4>
      <ul className="space-y-3 text-sm text-muted list-none p-0 m-0">{children}</ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="grid place-items-center size-10 rounded-xl bg-primary font-extrabold">ع</span>
            <span className="text-xl font-extrabold">{siteInfo.name}</span>
          </div>
          <p className="text-sm text-muted max-w-xs">{siteInfo.description}</p>
          <div className="flex gap-2 mt-5">
            {social.map(([Icon, href, label]) => (
              <a key={label} href={href} aria-label={label} className="grid place-items-center size-10 rounded-lg border border-line bg-card text-muted hover:text-primary transition-colors">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <Col title="استكشف">
          <li><a href="/">الرئيسية</a></li><li><a href="/blog">المدونة</a></li><li><a href="/about">من نحن</a></li>
        </Col>
        <Col title="التصنيفات">
          {categories.slice(0, 4).map((c) => <li key={c.name}><a href="/blog">{c.name}</a></li>)}
        </Col>
        <div>
          <h4 className="flex items-center gap-3 font-bold mb-5">ابق على اطلاع<span className="h-px w-8 bg-primary" /></h4>
          <p className="text-sm text-muted mb-4">اشترك للحصول على أحدث المقالات والتحديثات.</p>
          <input type="email" placeholder="أدخل بريدك الإلكتروني" className="w-full rounded-lg border border-line bg-card px-4 py-3 text-sm mb-3" />
          <button className="w-full rounded-full bg-primary py-3 font-bold hover:bg-primary-dark transition-colors">اشترك</button>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-wrap justify-between gap-3 py-5 text-xs text-muted">
          <span>© 2026 {siteInfo.name}. صنع بكل ♥ جميع الحقوق محفوظة.</span>
          <span className="flex gap-5"><a href="/terms">شروط الخدمة</a><a href="/privacy">سياسة الخصوصية</a></span>
        </div>
      </div>
    </footer>
  );
}
