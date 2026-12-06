import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { ClientForm, emptyClient } from "@/components/admin/ClientForm";
import { PageTitle, Panel } from "@/components/admin/ui";
import { ehrs } from "@/data/ehrs";
import { specialties } from "@/data/specialties";
import { getLead } from "@/lib/admin/leads";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function NewClientPage({
  searchParams,
}: {
  searchParams: Promise<{ lead?: string }>;
}) {
  const { lead: leadKey } = await searchParams;
  const db = getDb();
  const lead = db && leadKey ? await getLead(db, leadKey) : null;

  const initial = lead
    ? {
        ...emptyClient,
        practice: lead.practice,
        contactName: lead.name,
        email: lead.email,
        phone: lead.phone ?? "",
        specialty: lead.specialty ?? "",
      }
    : emptyClient;

  return (
    <>
      <Link
        href="/admin/clients"
        className="text-accent mb-3 inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold hover:underline"
      >
        <ArrowLeft aria-hidden className="size-4" /> All clients
      </Link>
      <PageTitle title={lead ? "Convert lead to client" : "Add client"} />
      <Panel className="max-w-3xl">
        <ClientForm
          initial={initial}
          sourceLead={lead?.key}
          specialtyOptions={specialties.map((s) => s.name)}
          ehrOptions={ehrs.map((e) => e.name)}
        />
      </Panel>
    </>
  );
}
