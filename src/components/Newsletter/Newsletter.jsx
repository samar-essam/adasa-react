import { Mail } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="container-x py-20">
      <div className="mx-auto max-w-2xl rounded-3xl border border-line bg-card p-8 md:p-12 text-center">
        <span className="mx-auto mb-5 grid size-14 place-items-center rounded-2xl bg-primary"><Mail /></span>
        <h2 className="text-3xl font-extrabold m-0">اشترك في <span className="text-primary">نشرتنا الإخبارية</span></h2>
        <p className="text-muted mt-3">احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row-reverse">
          <input type="email" placeholder="أدخل بريدك الإلكتروني" className="flex-1 rounded-xl border border-line bg-bg px-4 py-3 text-sm" />
          <button className="rounded-xl bg-primary px-7 py-3 font-bold hover:bg-primary-dark transition-colors">اشترك الآن</button>
        </div>
        <p className="mt-5 text-xs text-muted">بدون إزعاج • إلغاء الاشتراك في أي وقت</p>
      </div>
    </section>
  );
}
