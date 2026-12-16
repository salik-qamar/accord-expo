import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbJson } from "@/lib/seo";

export function Breadcrumbs({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  return (
    <>
      <nav
        className="flex flex-wrap gap-2 mb-4 text-muted text-[10px] font-bold uppercase tracking-[.08em] [&_a:hover]:text-brand"
        aria-label="Breadcrumb"
      >
        {items.map((item, index) => (
          <span key={item.path}>
            {index > 0 && <span aria-hidden="true"> / </span>}
            <Link href={item.path}>{item.name}</Link>
          </span>
        ))}
      </nav>
      <JsonLd data={breadcrumbJson(items)} />
    </>
  );
}
