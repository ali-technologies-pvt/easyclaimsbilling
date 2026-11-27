import { PushSettings } from "@/components/admin/PushSettings";
import { PageTitle, Panel } from "@/components/admin/ui";
import { adminSettings } from "@/db/schema";
import { adminForPage } from "@/lib/admin/guard";
import { getDb } from "@/lib/db";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const [check, db] = [await adminForPage(), getDb()];
  const row = db
    ? await db.select().from(adminSettings).where(eq(adminSettings.key, "visitor_alerts")).get()
    : undefined;

  return (
    <>
      <PageTitle title="Settings" />
      <Panel>
        <PushSettings initialVisitorAlerts={row?.value === "on"} />
      </Panel>
      {check.ok && <p className="text-text-muted mt-4 text-sm">Signed in as {check.user.email}</p>}
    </>
  );
}
