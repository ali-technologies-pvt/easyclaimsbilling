import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClientForm, clientToValues } from "@/components/admin/ClientForm";
import { LocalTime } from "@/components/admin/LocalTime";
import { PageTitle, Panel } from "@/components/admin/ui";
import { ehrs } from "@/data/ehrs";
import { specialties } from "@/data/specialties";
import { clientStageLabel, getClient } from "@/lib/admin/clients";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ClientPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const db = getDb();
  const client = db && /^\d{1,9}$/.test(id) ? await getClient(db, Number(id)) : null;
  if (!client) notFound();

  return (
    <>
      <Link
        href="/admin/clients"
        className="text-accent mb-3 inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold hover:underline"
      >
        <ArrowLeft aria-hidden className="size-4" /> All clients
      </Link>
      <PageTitle title={client.practice}>
        <span className="bg-sky text-primary rounded-full px-3 py-1 text-sm font-semibold">
          {clientStageLabel[client.stage]}
        </span>
      </PageTitle>
      <p className="text-text-muted -mt-3 mb-5 text-sm">
        Added <LocalTime seconds={client.createdAt} />
        {client.sourceLead && (
          <>
            {" · from "}
            <Link
              href={`/admin/leads/${client.sourceLead}`}
              className="text-accent hover:underline"
            >
              lead {client.sourceLead}
            </Link>
          </>
        )}
      </p>
      <Panel className="max-w-3xl">
        <ClientForm
          clientId={client.id}
          initial={clientToValues(client)}
          specialtyOptions={specialties.map((s) => s.name)}
          ehrOptions={ehrs.map((e) => e.name)}
        />
      </Panel>
    </>
  );
}
