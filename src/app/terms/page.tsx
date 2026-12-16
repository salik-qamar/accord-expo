import * as ui from "@/components/styles";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { metadata as makeMetadata } from "@/lib/seo";

export const metadata = makeMetadata(
  "Website terms",
  "Terms for using the Accord Expo public website.",
  "/terms",
);
export default function Terms() {
  return (
    <>
      <section className={ui.pageHero}>
        <div className={ui.shell}>
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Terms", path: "/terms" },
            ]}
          />
          <p className={ui.eyebrow}>Website terms</p>
          <h1>Terms of website use.</h1>
          <p className={ui.lede}>Effective 11 December 2026</p>
        </div>
      </section>
      <article className="py-[clamp(32px,4vw,56px)]">
        <div className={`${ui.narrow} ${ui.prose}`}>
          <h2>Website information</h2>
          <p>
            This website provides general information about Accord Expo and
            exhibition-related services. Service availability, deliverables,
            fees and timelines are agreed separately in writing.
          </p>
          <h2>Exhibition information</h2>
          <p>
            Event dates, venues and participation conditions may change. Confirm
            current information with the organiser before making travel,
            shipping or financial commitments.
          </p>
          <h2>Travel and commercial decisions</h2>
          <p>
            Visa decisions remain with the relevant authority. Business results
            depend on many factors, including event fit, preparation, offer and
            follow-up. Specialist legal, tax, regulatory, customs or financial
            advice should be obtained from qualified professionals.
          </p>
          <h2>Intellectual property</h2>
          <p>
            The Accord Expo name, website design and original content may not be
            copied or republished without permission. Third-party names and
            marks remain the property of their respective owners.
          </p>
          <h2>Acceptable use</h2>
          <p>
            You must not misuse the website, attempt unauthorised access,
            interfere with its operation or submit unlawful, misleading or
            harmful material.
          </p>
          <h2>Contact</h2>
          <p>
            Questions about these terms can be sent to{" "}
            <a href="mailto:marketing@accordexpo.com">
              marketing@accordexpo.com
            </a>
            .
          </p>
        </div>
      </article>
    </>
  );
}
