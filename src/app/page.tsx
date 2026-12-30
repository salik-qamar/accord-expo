import * as ui from "@/components/styles";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  Globe2,
  Building2,
  Handshake,
  Plane,
  Package,
  Megaphone,
  ChartNoAxesCombined,
  CalendarDays,
  BriefcaseBusiness,
} from "lucide-react";

import { Cta } from "@/components/cta";
import { FaqList } from "@/components/faq-list";
import { faqs, site } from "@/content/site";
import { services } from "@/content/services";
import { industries } from "@/content/industries";

const serviceIcons = [
  CalendarDays,
  Globe2,
  ChartNoAxesCombined,
  Megaphone,
  Plane,
  Package,
  Building2,
  Handshake,
  BriefcaseBusiness,
];

const processSteps = [
  {
    title: "Define the objective",
    description:
      "What market, audience and business conversation should this event support?",
  },
  {
    title: "Verify the opportunity",
    description:
      "Confirm official event information, fit, role, timing and participation route.",
  },
  {
    title: "Build the presence",
    description:
      "Align the stand, messages, travel, logistics and show-day responsibilities.",
  },
  {
    title: "Work the follow-up",
    description:
      "Capture conversations, owners and next actions before the event closes.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ================= HERO SECTION ================= */}

      <section className="relative grid items-stretch overflow-hidden bg-cream py-6 phone:pt-3 phone:pb-5">
        <div className="shell mx-auto grid w-[min(1160px,100%_-_48px)] grid-cols-[1fr_1fr] items-center gap-[30px] phone:w-[calc(100%_-_32px)] phone:grid-cols-1 phone:gap-3">
          {/* HERO CONTENT */}

          <div className="accord-home-copy relative flex flex-col justify-center py-6 phone:py-3 [&_h1]:max-w-[760px] [&_.lede]:max-w-[650px]">
            <p className={ui.eyebrow}>
              International trade promotion & exhibition support
            </p>

            <h1>
              Taking your business{" "}

              <span className="relative inline-block text-[#b84c0b]">
                beyond borders.

                {/* ANIMATED SVG UNDERLINE */}

                <svg
                  aria-hidden="true"
                  viewBox="0 0 320 16"
                  fill="none"
                  className="pointer-events-none absolute top-full left-0 w-full"
                >
                  <path
                    className="accord-home-route"
                    pathLength="1"
                    d="M3 11 Q135 -4 304 9"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />

                  <path
                    className="accord-home-arrow"
                    d="M301 2 L318 10 L300 15 L305 9 Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
            </h1>

            <p className={ui.lede}>
              Accord Expo connects exporters, manufacturers and organisers
              with international exhibition opportunities—and the practical
              support required to approach them with clarity.
            </p>

            {/* HERO BUTTONS */}

            <div className="hero-actions mt-[10px] flex flex-wrap gap-[.8rem] compact:[&_a]:w-full">
              <Link
                className={`${ui.btn} ${ui.btnPrimary}`}
                href="/exhibitions"
              >
                Explore exhibitions

                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                />
              </Link>

              <Link
                className={`${ui.btn} border-current bg-transparent hover:border-ink hover:bg-ink hover:text-white`}
                href="/enquiry"
              >
                Talk to an expert
              </Link>
            </div>
          </div>

          {/* HERO IMAGE */}

          <figure className="accord-home-media relative m-0 w-full min-w-0 overflow-hidden rounded-[16px] border border-[#071426]/10 bg-white shadow-[0_18px_45px_-24px_rgba(7,20,38,.35)]">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f0ede7] phone:aspect-[16/11]">
              <Image
                src="/images/real/home-hero.png"
                alt="International trade exhibition where business visitors discuss industrial products"
                fill
                priority
                unoptimized
                className="object-cover object-center"
                style={{ filter: "none", opacity: 1 }}
              />
            </div>
            <figcaption className="border-t border-[#071426]/10 px-4 py-3 sm:px-5">
              <p className="mb-1 text-[10px] font-bold tracking-[.13em] text-[#b84c0b] uppercase">
                Accord Expo · New Delhi · International outlook
              </p>
              <p className="m-0 text-[13px] leading-relaxed text-ink">
                Trade exhibitions are not just dates in a calendar. They are
                structured opportunities to enter the right room, prepared.
              </p>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ================= TRUST SECTION ================= */}

      <section
        className="bg-ink text-white"
        aria-label="Accord Expo approach"
      >
        <div
          className={`${ui.shell} trust-grid grid grid-cols-[1.25fr_repeat(3,1fr)] tablet:grid-cols-2 compact:grid-cols-1 *:flex *:flex-col *:justify-center *:border-r *:border-white/15 *:p-4 phone:*:p-3 [&_strong]:text-[.72rem] [&_strong]:tracking-[.13em] [&_strong]:text-brand [&_strong]:uppercase [&_span]:mt-2 [&_span]:text-[12px] [&_span]:text-[#dce4ec]`}
        >
          <div>
            <strong>{site.tagline}</strong>

            <span>
              A business facilitator connecting companies, exhibition
              organisers and international market opportunities.
            </span>
          </div>

          <div>
            <strong>For exporters</strong>

            <span>
              Find a considered route to international exhibition
              participation.
            </span>
          </div>

          <div>
            <strong>For organisers</strong>

            <span>
              Discuss representation, promotion and participation support.
            </span>
          </div>

          <div>
            <strong>For exhibitors</strong>

            <span>
              Coordinate practical services from planning to the show floor.
            </span>
          </div>
        </div>
      </section>

      {/* ================= ABOUT SECTION ================= */}

      <section className="py-[clamp(32px,4vw,56px)]">
        <div
          className={`${ui.shell} intro-grid grid grid-cols-[.85fr_1.15fr] items-start gap-[clamp(18px,4vw,48px)] phone:grid-cols-1`}
        >
          <div>
            <p className={ui.eyebrow}>
              What Accord Expo does
            </p>

            <h2>
              From market intent to a{" "}

              <span className="text-[#b84c0b]">
                show-ready plan.
              </span>
            </h2>
          </div>

          <div>
            <p className={ui.lede}>
              International exhibitions can open valuable conversations,
              but only when event fit, commercial purpose and operational
              delivery line up. Accord Expo helps businesses organise that
              work.
            </p>

            <p>
              Our role is to bring structure to the participation journey:
              understanding your objective, assessing the opportunity,
              coordinating the right services and preparing for meaningful
              follow-up. Every engagement begins with a clear scope and
              practical plan.
            </p>

            <Link
              className={ui.linkArrow}
              href="/about"
            >
              Understand our role

              <ArrowRight
                size={18}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= SERVICES SECTION ================= */}

      <section
        className={`py-[clamp(32px,4vw,56px)] ${ui.darkSection}`}
      >
        <div className={ui.shell}>
          <p className={ui.eyebrow}>
            Connected support
          </p>

          <div className={ui.split}>
            <h2>
              One exhibition. Many moving parts.
            </h2>

            <p className={ui.lede}>
              A coherent plan links market research, event selection,
              communication, space, travel, logistics and on-site delivery.
            </p>
          </div>

          {/* ANIMATED SERVICE CARDS */}

          <div className="mt-[18px] grid grid-cols-3 gap-[10px] phone:grid-cols-2">
            {services.map((service, index) => {
              const Icon =
                serviceIcons[index % serviceIcons.length];

              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="home-service-card group flex items-center gap-[10px] rounded-[9px] border border-[#ffffff25] bg-[#ffffff0b] p-[14px] font-bold transition-colors duration-200 hover:border-[#ffad6c] hover:bg-[#ffffff18] phone:gap-[6px] phone:p-[10px] [&>svg]:shrink-0 [&>svg:first-child]:text-[#ffad6c] [&>svg:last-child]:ml-auto [&_span]:text-[13px] phone:[&_span]:text-[12px]"
                >
                  <Icon
                    size={22}
                    aria-hidden="true"
                  />

                  <span>
                    {service.shortTitle}
                  </span>

                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= INDUSTRY FOCUS ================= */}

      <section className="py-[clamp(32px,4vw,56px)]">
        <div className={ui.shell}>
          <div className={ui.split}>
            <div>
              <p className={ui.eyebrow}>
                Industry focus
              </p>

              <h2>
                Different sectors need different conversations.
              </h2>
            </div>

            <p className={ui.lede}>
              The audience, product, evidence and operating requirements
              change from one trade sector to another. Our planning reflects
              that context.
            </p>
          </div>

          {/* RESPONSIVE INDUSTRY GRID */}

          <div className="mt-6 grid grid-cols-1 gap-[10px] min-[481px]:grid-cols-2 min-[721px]:grid-cols-3">
            {industries.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="accord-home-industry group block overflow-hidden rounded-[12px] border border-[#071426]/10 bg-white text-ink shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              >
                {/* Original image: no blur, overlay or zoom */}
                <div className="relative aspect-video w-full overflow-hidden bg-[#f0ede7]">
                  <Image
                    src={industry.image}
                    alt=""
                    fill
                    unoptimized
                    className="object-cover object-center"
                    style={{ filter: "none", opacity: 1 }}
                  />
                </div>

                <span className="flex items-center justify-between gap-3 px-4 py-3 text-[13px] leading-tight font-extrabold text-ink">
                  {industry.shortTitle}
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="shrink-0 text-[#b84c0b] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  />
                </span>
              </Link>
            ))}
          </div>

          {/* INDUSTRY BUTTON */}

          <p className="mt-8">
            <Link
              className={ui.linkArrow}
              href="/industries"
            >
              Explore all industries

              <ArrowRight
                size={18}
                aria-hidden="true"
              />
            </Link>
          </p>
        </div>
      </section>

      {/* ================= PARTICIPATION PATHWAY ================= */}

      <section className="bg-mist py-[clamp(32px,4vw,56px)]">
        <div className={ui.shell}>
          <p className={ui.eyebrow}>
            The participation pathway
          </p>

          <div className={ui.split}>
            <h2>
              Move forward in the right order.
            </h2>

            <p className={ui.lede}>
              Every exhibition is different, but a disciplined decision
              sequence reduces preventable uncertainty.
            </p>
          </div>

          {/* PROCESS WITHOUT NUMBERS */}

          <div className={ui.processGrid}>
            {processSteps.map((step) => (
              <div
                key={step.title}
                className={ui.processStep}
              >
                <h3>
                  {step.title}
                </h3>

                <p>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= QUOTE SECTION ================= */}

      <section className="quote-band bg-brand py-[clamp(32px,4vw,56px)] text-[#101010] [&_.shell]:grid [&_.shell]:grid-cols-[.7fr_1.3fr] [&_.shell]:items-center [&_.shell]:gap-5 phone:[&_.shell]:grid-cols-1 [&_blockquote]:text-[clamp(20px,2.5vw,32px)] [&_blockquote]:leading-[1.25] [&_blockquote]:font-bold [&_blockquote]:tracking-[-.035em]">
        <div className={ui.shell}>
          <p className={ui.eyebrow}>
            Our point of view
          </p>

          <blockquote>
            “Global reach begins with one well-prepared conversation.”
          </blockquote>
        </div>
      </section>

      {/* ================= FAQ SECTION ================= */}

      <section className="py-[clamp(32px,4vw,56px)]">
        <div className={ui.narrow}>
          <p className={ui.eyebrow}>
            Useful answers
          </p>

          <h2>
            Before you make the next move.
          </h2>

          <FaqList items={faqs.slice(0, 4)} />

          <p className="mt-8">
            <Link
              className={ui.linkArrow}
              href="/faq"
            >
              View all frequently asked questions

              <ArrowRight
                size={18}
                aria-hidden="true"
              />
            </Link>
          </p>
        </div>
      </section>

      {/* Subtle, one-time animations; never animate the image pixels or blur. */}
      <style>{`
        @keyframes accord-home-copy-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: none; }
        }
        @keyframes accord-home-media-in {
          from { transform: translateY(8px); }
          to { transform: none; }
        }
        @keyframes accord-home-route-in {
          from { stroke-dashoffset: 1; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes accord-home-arrow-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @media (prefers-reduced-motion: no-preference) {
          .accord-home-copy {
            animation: accord-home-copy-in 650ms cubic-bezier(.22,1,.36,1) both;
          }
          .accord-home-media {
            animation: accord-home-media-in 700ms cubic-bezier(.22,1,.36,1) both;
          }
          .accord-home-route {
            stroke-dasharray: 1;
            animation: accord-home-route-in 850ms 220ms ease-out both;
          }
          .accord-home-arrow {
            animation: accord-home-arrow-in 250ms 1000ms ease-out both;
          }
        }
      `}</style>

      {/* ================= CALL TO ACTION ================= */}

      <Cta />
    </>
  );
}