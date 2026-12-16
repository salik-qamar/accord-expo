import * as ui from "@/components/styles";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { metadata as makeMetadata } from "@/lib/seo";

export const metadata = makeMetadata(
  "Privacy policy",
  "How Accord Expo handles information submitted through this website.",
  "/privacy-policy",
);
export default function Privacy() {
  return (
    <>
      <section className={ui.pageHero}>
        <div className={ui.shell}>
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Privacy policy", path: "/privacy-policy" },
            ]}
          />
          <p className={ui.eyebrow}>Privacy policy</p>
          <h1>How we handle your information.</h1>
          <p className={ui.lede}>Effective 11 December 2026</p>
        </div>
      </section>
      <article className="py-[clamp(32px,4vw,56px)]">
        <div className={`${ui.narrow} ${ui.prose}`}>
          <h2>Information we collect</h2>
          <p>
            When you send an enquiry, we collect the details you provide, such
            as your name, company, business email, optional phone number,
            country, area of interest and message. We may also record limited
            technical information needed to protect the form from abuse.
          </p>
          <h2>How we use it</h2>
          <p>
            We use enquiry information to understand your requirement, respond
            to you, coordinate relevant services and maintain an operational
            record of the conversation. We do not sell personal information.
          </p>
          <h2>Storage and access</h2>
          <p>
            Enquiries are stored in a secured database and are available only to
            authorised personnel and service providers who need access for
            hosting, email delivery or business operations.
          </p>
          <h2>Retention</h2>
          <p>
            Enquiry records are normally retained for up to 730 days unless a
            shorter or longer period is required for an active business
            relationship, legal obligation or dispute.
          </p>
          <h2>Your choices</h2>
          <p>
            You may request access, correction or deletion of your enquiry
            information by emailing{" "}
            <a href="mailto:marketing@accordexpo.com">
              marketing@accordexpo.com
            </a>
            . Please do not submit passports, payment information or other
            sensitive documents through the website form.
          </p>
          <h2>Cookies</h2>
          <p>
            This website uses only essential functionality by default. If
            analytics or other optional technologies are introduced, this policy
            and any required consent controls will be updated.
          </p>
          <h2>Updates</h2>
          <p>
            We may update this policy as our services or legal obligations
            change. The effective date above shows the latest published version.
          </p>
        </div>
      </article>
    </>
  );
}
