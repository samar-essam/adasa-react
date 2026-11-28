import { SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <section className="grid-bg grid min-h-[60vh] place-items-center text-center">
      <div className="container-x py-20">
        <span className="mx-auto mb-6 grid size-20 place-items-center rounded-2xl border border-line bg-card text-primary"><SearchX size={36} /></span>
        <p className="m-0 text-7xl font-extrabold text-primary">404</p>
        <h1 className="mt-2 mb-3 text-3xl font-extrabold">الصفحة غير موجودة</h1>
        <p className="mx-auto mb-8 max-w-md text-muted">الرابط اللي فتحته غير صحيح أو الصفحة اتنقلت. ارجع للرئيسية أو تصفح المقالات.</p>
        <div className="flex justify-center gap-3">
          <a href="/" className="rounded-xl bg-primary px-6 py-3 font-bold">العودة للرئيسية</a>
          <a href="/blog" className="rounded-xl border border-line bg-card px-6 py-3 font-semibold">تصفح المقالات</a>
        </div>
      </div>
    </section>
  );
}
