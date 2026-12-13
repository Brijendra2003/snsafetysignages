import { ArrowRight, Award, CalendarCheck, ExternalLink, FileText, Hash } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { CtaSection } from "@/components/site/cta-section";
import { PageHero } from "@/components/site/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { getCertificates } from "@/lib/data/public";
import type { Certificate } from "@/lib/types";
import { cldUrl, formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Certifications",
  description:
    "Quality and compliance certificates held by SN Safety & Signages for our safety signages, emergency & exit lights and photoluminescent products.",
  alternates: { canonical: "/certifications" },
};

function CertificateCard({ c, index }: { c: Certificate; index: number }) {
  // Prefer the PDF for "view"; fall back to the full-size image.
  const viewUrl = c.file_url ?? c.image_url;

  return (
    <li
      className="anim-intro group flex flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-ink-100 transition hover:-translate-y-1 hover:shadow-lift"
      style={{ ["--d" as string]: `${Math.min(index, 8) * 70}ms` }}
    >
      <a
        href={viewUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${c.title}`}
        className="relative block aspect-[4/3] bg-gradient-to-br from-brand-50 to-ink-50"
      >
        <Image
          src={cldUrl(c.image_url, 900)}
          alt={c.title}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-contain p-5 transition duration-300 group-hover:scale-[1.03]"
        />
      </a>

      <div className="flex flex-1 flex-col p-6">
        <h2 className="text-xl leading-snug font-bold">{c.title}</h2>
        {c.issuer && <p className="mt-1 text-sm font-medium text-accent-700">{c.issuer}</p>}
        {c.description && <p className="mt-3 text-sm leading-relaxed text-ink-500">{c.description}</p>}

        {(c.certificate_no || c.issued_on || c.valid_until) && (
          <dl className="mt-4 grid gap-1.5 text-sm text-ink-700">
            {c.certificate_no && (
              <div className="flex items-center gap-2">
                <Hash className="size-4 text-ink-400" aria-hidden />
                <dt className="sr-only">Certificate number</dt>
                <dd className="font-medium">{c.certificate_no}</dd>
              </div>
            )}
            {(c.issued_on || c.valid_until) && (
              <div className="flex items-center gap-2">
                <CalendarCheck className="size-4 text-ink-400" aria-hidden />
                <dt className="sr-only">Validity</dt>
                <dd>
                  {c.issued_on && <>Issued {formatDate(c.issued_on)}</>}
                  {c.issued_on && c.valid_until && " · "}
                  {c.valid_until && <>Valid till {formatDate(c.valid_until)}</>}
                </dd>
              </div>
            )}
          </dl>
        )}

        <a
          href={viewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-700 hover:text-brand-900"
        >
          {c.file_url ? <FileText className="size-4" /> : <ExternalLink className="size-4" />}
          {c.file_url ? "View PDF" : "View full size"}
        </a>
      </div>
    </li>
  );
}

export default async function CertificationsPage() {
  const certificates = await getCertificates();

  return (
    <>
      <PageHero
        eyebrow="Certifications"
        crumbs={[{ href: "/", label: "Home" }, { label: "Certifications" }]}
        title={
          <>
            Certified quality, <span className="text-accent-600">verified compliance.</span>
          </>
        }
        description="Our products and processes are tested and certified, so your signage passes fire NOC and safety audits with confidence. Need a copy for your audit file? Just ask."
      />

      <section className="container-page py-14 sm:py-20">
        {certificates.length ? (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((c, i) => (
              <CertificateCard key={c.id} c={c} index={i} />
            ))}
          </ul>
        ) : (
          <div className="mx-auto max-w-lg rounded-3xl bg-white p-10 text-center shadow-soft ring-1 ring-ink-100">
            <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-accent-50 text-accent-600">
              <Award className="size-7" />
            </span>
            <h2 className="mt-5 text-2xl font-bold">Certificates coming soon</h2>
            <p className="mt-2 text-ink-500">We are uploading our certificates. Contact us and we&apos;ll share copies for your audit right away.</p>
            <ButtonLink href="/contact" className="mt-6">
              Request certificates <ArrowRight className="size-4" />
            </ButtonLink>
          </div>
        )}
      </section>

      <CtaSection />
    </>
  );
}
