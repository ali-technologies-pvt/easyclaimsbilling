import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import type { LegalDoc } from "@/data/legal";
import { formatDate } from "@/lib/utils";

/** Layout shared by the Privacy Policy, Terms and HIPAA notice. */
export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <section className="bg-background pt-8 pb-24 md:pt-12">
      <Container>
        <Breadcrumbs items={[{ label: doc.title }]} />
        <div className="mx-auto mt-10 max-w-[44rem]">
          <h1 className="text-h1 text-primary font-semibold text-balance">{doc.title}</h1>
          <p className="text-text-muted mt-3">Last updated {formatDate(doc.updated)}</p>
          <p className="text-text mt-8 text-lg leading-relaxed">{doc.intro}</p>
          <div className="bg-surface rounded-card text-text-muted mt-8 p-5 text-sm">
            This is draft text for review. It must be checked by a qualified lawyer before the
            website goes live.
          </div>
          {doc.sections.map((section) => (
            <section key={section.heading} className="mt-12">
              <h2 className="text-h3 text-primary font-semibold">{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="text-text mt-4 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </Container>
    </section>
  );
}
