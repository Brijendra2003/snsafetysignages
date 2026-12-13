import type { Metadata } from "next";
import { CertificatesManager } from "@/components/admin/content-managers";
import { PageHeader } from "@/components/admin/ui";
import { listCertificates } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Certificates" };

export default async function CertificatesPage() {
  const certificates = await listCertificates();
  return (
    <>
      <PageHeader title="Certificates" description="Shown on the public Certifications page. Hidden or expired ones can be kept here for records." />
      <CertificatesManager certificates={certificates} />
    </>
  );
}
