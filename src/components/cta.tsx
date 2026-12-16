import * as ui from "@/components/styles";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export function Cta({
  title = "Where do you want your business to go next?",
  text = "Tell us the market, event or participation question you are working through.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="py-7">
      <div
        className={`${ui.shell} cta-panel bg-navy text-white p-[26px] phone:p-5 rounded-[12px] grid grid-cols-[1fr_auto] phone:grid-cols-1 gap-8 items-center [&_h2]:max-w-[750px] [&_h2]:mb-2 [&_p]:text-[#bcc8d5] [&_p]:m-0`}
      >
        <div>
          <p className={ui.eyebrow}>Start a conversation</p>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Link href="/enquiry" className={`${ui.btn} ${ui.btnPrimary}`}>
          Start an enquiry <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}
