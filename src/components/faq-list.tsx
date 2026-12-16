export function FaqList({
  items,
}: {
  items: readonly { q: string; a: string }[];
}) {
  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <details
          className="faq-item group border-b border-line [&_p]:pr-12 [&_p]:pb-3 [&_p]:text-muted [&_p]:max-w-[820px]"
          key={item.q}
        >
          <summary className="flex cursor-pointer list-none justify-between gap-8 py-3 text-[14px] font-extrabold [&::-webkit-details-marker]:hidden after:text-brand after:text-[1.4rem] after:content-['+'] group-open:after:content-['−']">
            {item.q}
          </summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
