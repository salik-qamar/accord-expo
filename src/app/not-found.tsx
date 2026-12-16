import * as ui from "@/components/styles";
import Link from "next/link";
export default function NotFound() {
  return (
    <section className={`${ui.pageHero} min-h-[70vh] grid items-center`}>
      <div className={ui.shell}>
        <p className={ui.eyebrow}>404 · Page not found</p>
        <h1>Let&apos;s get you back on course.</h1>
        <p className={ui.lede}>
          The page you requested may have moved. Explore our services,
          industries and exhibition support from the home page.
        </p>
        <Link className={`${ui.btn} ${ui.btnPrimary}`} href="/">
          Return home
        </Link>
      </div>
    </section>
  );
}
