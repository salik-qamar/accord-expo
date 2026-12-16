import * as ui from "@/components/styles";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Cta } from "@/components/cta";
import { metadata as makeMetadata } from "@/lib/seo";

export const metadata = makeMetadata(
  "For exhibition organisers",
  "Discuss exhibition representation, promotion, market outreach and operational support with Accord Expo.",
  "/organisers",
);
const workstreams = [
  [
    "Market representation",
    "A clearly defined, documented role for outreach and participant communication in an agreed market.",
  ],
  [
    "Exhibitor development",
    "Sector-led prospecting, qualification inputs and a practical participation pathway for interested companies.",
  ],
  [
    "Promotion planning",
    "Locally relevant messaging, channel coordination and approved campaign materials around the official event proposition.",
  ],
  [
    "Participation support",
    "A connected route from exhibitor onboarding to travel, stand, logistics and on-site coordination where confirmed.",
  ],
];

export default function Organisers() {
  return (
    <>
      <section className={ui.pageHero}>
        <div className={ui.shell}>
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "For organisers", path: "/organisers" },
            ]}
          />
          <p className={ui.eyebrow}>For organisers</p>
          <h1>Turn market interest into a clear participation pathway.</h1>
          <p className={ui.lede}>
            International organisers can discuss India-focused representation,
            exhibitor outreach, promotion and practical participation support
            shaped around their market goals.
          </p>
        </div>
      </section>
      <section className="py-[clamp(32px,4vw,56px)]">
        <div className={`${ui.shell} ${ui.split}`}>
          <div>
            <p className={ui.eyebrow}>Partnership model</p>
            <h2>
              Local context, official information and accountable delivery.
            </h2>
          </div>
          <div className={ui.prose}>
            <p className={ui.lede}>
              Strong representation requires more than forwarding a sales deck.
              It needs a clear event proposition, sector understanding,
              qualified communication and an operating bridge between the
              organiser and prospective exhibitors.
            </p>
            <p>
              Accord Expo begins by understanding the organiser&apos;s
              objectives, priority segments, market approach and approval
              process, then builds an outreach or delivery scope around them.
            </p>
            <Link
              className={`${ui.btn} ${ui.btnDark}`}
              href="/enquiry?interest=organiser&source=organisers"
            >
              Discuss a partnership <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section className="py-7">
        <div className={`${ui.shell} ${ui.detailImage}`}>
          <Image
            className="object-cover object-center"
            src="/images/real/onsite-operations.webp"
            alt="International exhibition operations team coordinating on the show floor"
            fill
            sizes="(max-width: 720px) calc(100vw - 32px), (max-width: 1208px) calc(100vw - 48px), 1160px"
          />
        </div>
      </section>
      <section className={`py-[clamp(32px,4vw,56px)] ${ui.darkSection}`}>
        <div className={ui.shell}>
          <p className={ui.eyebrow}>Potential workstreams</p>
          <h2>Build the scope around the market objective.</h2>
          <div className={ui.plainGrid}>
            {workstreams.map(([t, p]) => (
              <div className={ui.plainCard} key={t}>
                <h3>{t}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-[clamp(32px,4vw,56px)]">
        <div className={`${ui.shell} ${ui.split}`}>
          <div>
            <p className={ui.eyebrow}>A useful organiser brief</p>
            <h2>Share enough evidence to define the opportunity.</h2>
          </div>
          <ol className={ui.numberList}>
            <li>Official event identity, ownership and source links</li>
            <li>Dates, venue, industry and target participant profile</li>
            <li>Markets and exhibitor segments you want to develop</li>
            <li>The representation, promotion or delivery scope required</li>
            <li>
              Timelines, responsibilities, commercial framework and approvals
            </li>
          </ol>
        </div>
      </section>
      <Cta title="Discuss an organiser partnership." />
    </>
  );
}
