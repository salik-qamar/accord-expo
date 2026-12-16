import * as ui from "@/components/styles";
import Image from "next/image";
import Link from "next/link";
import { industries } from "@/content/industries";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { absoluteContact } from "@/lib/utils";

export function Footer() {
  const contact = absoluteContact();
  const phoneHref = contact.phone.replace(/[^+\d]/g, "");
  return (
    <footer className="bg-[#06101e] text-white pt-8 pb-[18px]">
      <div className={ui.shell}>
        <div className="grid grid-cols-[1.4fr_repeat(3,1fr)] tablet:grid-cols-2 phone:grid-cols-1 gap-6 phone:gap-[18px]">
          <div className="[&_p]:text-[#9fb0c2] [&_p]:max-w-[360px] [&_p]:mt-[1.3rem]">
            <Image
              className="w-40 h-auto object-contain brightness-0 invert opacity-96"
              src="/brand/accord-expo-logo-transparent.png"
              width={1400}
              height={391}
              alt="Accord Expo"
            />
            <p>{site.description}</p>
            <p>
              <strong>{site.tagline}</strong>
            </p>
            <div className="grid gap-[.35rem] mt-6 text-[#c6d1db] text-[.86rem] [&_a:hover]:text-white [&_span]:max-w-[370px]">
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <a href={`tel:${phoneHref}`}>{contact.phone}</a>
              <span>{contact.address}</span>
            </div>
          </div>
          <div className={ui.footerColumn}>
            <h3>Explore</h3>
            <Link href="/about">About Accord</Link>
            <Link href="/global-network">Global network</Link>
            <Link href="/exhibitors">For exhibitors</Link>
            <Link href="/organisers">For organisers</Link>
            <Link href="/insights">Insights</Link>
          </div>
          <div className={ui.footerColumn}>
            <h3>Services</h3>
            {services.slice(0, 6).map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`}>
                {s.shortTitle}
              </Link>
            ))}
          </div>
          <div className={ui.footerColumn}>
            <h3>Connect</h3>
            <Link href="/enquiry">Start an enquiry</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/faq">Frequently asked questions</Link>
            <h3 className="mt-[1.4rem]">Selected industries</h3>
            {industries.slice(0, 3).map((i) => (
              <Link key={i.slug} href={`/industries/${i.slug}`}>
                {i.shortTitle}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex justify-between gap-4 mt-5 pt-[14px] border-t border-white/14 text-[#8193a7] text-[.78rem] phone:flex-col">
          <span>
            © {new Date().getFullYear()} Accord Expo. All rights reserved.
          </span>
          <span>
            <Link href="/privacy-policy">Privacy</Link> ·{" "}
            <Link href="/terms">Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
