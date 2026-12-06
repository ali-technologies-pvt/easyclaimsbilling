"use client";

import { Check, LoaderCircle, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { clientStageLabel, clientStages, type Client, type ClientStage } from "@/lib/admin/clients";
import { cn } from "@/lib/utils";

type Values = {
  practice: string;
  contactName: string;
  email: string;
  phone: string;
  specialty: string;
  ehr: string;
  plan: string;
  stage: ClientStage;
  notes: string;
};

export const emptyClient: Values = {
  practice: "",
  contactName: "",
  email: "",
  phone: "",
  specialty: "",
  ehr: "",
  plan: "",
  stage: "onboarding",
  notes: "",
};

export const clientToValues = (c: Client): Values => ({
  practice: c.practice,
  contactName: c.contactName,
  email: c.email,
  phone: c.phone ?? "",
  specialty: c.specialty ?? "",
  ehr: c.ehr ?? "",
  plan: c.plan ?? "",
  stage: c.stage,
  notes: c.notes ?? "",
});

const field =
  "border-border bg-background text-text focus-visible:border-accent rounded-control min-h-11 w-full border px-3 text-base";

export function ClientForm({
  clientId,
  initial,
  sourceLead,
  specialtyOptions,
  ehrOptions,
}: {
  clientId?: number;
  initial: Values;
  sourceLead?: string;
  specialtyOptions: string[];
  ehrOptions: string[];
}) {
  const router = useRouter();
  const [values, setValues] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const set = <K extends keyof Values>(key: K, value: Values[K]) =>
    setValues((current) => ({ ...current, [key]: value }));

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage(null);
    try {
      const response = await fetch(
        clientId ? `/admin/api/clients/${clientId}` : "/admin/api/clients",
        {
          method: clientId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(clientId ? values : { ...values, sourceLead }),
        },
      );
      const data = (await response.json().catch(() => null)) as { id?: number } | null;
      if (!response.ok) throw new Error("failed");
      if (clientId) {
        setMessage("Saved.");
        router.refresh();
      } else {
        router.push(`/admin/clients/${data?.id ?? ""}`);
        router.refresh();
      }
    } catch {
      setMessage("Could not save. Check the name and email, then try again.");
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!clientId || !window.confirm("Delete this client? This cannot be undone.")) return;
    setBusy(true);
    const response = await fetch(`/admin/api/clients/${clientId}`, { method: "DELETE" });
    if (response.ok) {
      router.push("/admin/clients");
      router.refresh();
    } else {
      setMessage("Could not delete. Try again.");
      setBusy(false);
    }
  }

  const label = "text-text mb-1.5 block text-sm font-semibold";

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="practice">
            Practice name{" "}
            <span aria-hidden className="text-danger">
              *
            </span>
          </label>
          <input
            id="practice"
            required
            minLength={2}
            maxLength={120}
            value={values.practice}
            onChange={(e) => set("practice", e.target.value)}
            className={field}
          />
        </div>
        <div>
          <label className={label} htmlFor="contactName">
            Contact person{" "}
            <span aria-hidden className="text-danger">
              *
            </span>
          </label>
          <input
            id="contactName"
            required
            minLength={2}
            maxLength={100}
            value={values.contactName}
            onChange={(e) => set("contactName", e.target.value)}
            className={field}
          />
        </div>
        <div>
          <label className={label} htmlFor="email">
            Email{" "}
            <span aria-hidden className="text-danger">
              *
            </span>
          </label>
          <input
            id="email"
            type="email"
            required
            maxLength={160}
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            className={field}
          />
        </div>
        <div>
          <label className={label} htmlFor="phone">
            Phone
          </label>
          <input
            id="phone"
            type="tel"
            maxLength={40}
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            className={field}
          />
        </div>
        <div>
          <label className={label} htmlFor="specialty">
            Specialty
          </label>
          <input
            id="specialty"
            list="specialty-options"
            maxLength={80}
            value={values.specialty}
            onChange={(e) => set("specialty", e.target.value)}
            className={field}
          />
          <datalist id="specialty-options">
            {specialtyOptions.map((name) => (
              <option key={name} value={name} />
            ))}
          </datalist>
        </div>
        <div>
          <label className={label} htmlFor="ehr">
            EHR or billing software
          </label>
          <input
            id="ehr"
            list="ehr-options"
            maxLength={80}
            value={values.ehr}
            onChange={(e) => set("ehr", e.target.value)}
            className={field}
          />
          <datalist id="ehr-options">
            {ehrOptions.map((name) => (
              <option key={name} value={name} />
            ))}
          </datalist>
        </div>
      </div>

      <div>
        <label className={label} htmlFor="plan">
          Service and fee
        </label>
        <input
          id="plan"
          maxLength={160}
          value={values.plan}
          onChange={(e) => set("plan", e.target.value)}
          className={field}
          placeholder="For example: Full billing, 2.99%"
        />
      </div>

      <div>
        <p className={label} id="stage-label">
          Stage
        </p>
        <div role="group" aria-labelledby="stage-label" className="flex flex-wrap gap-2">
          {clientStages.map((stage) => (
            <button
              key={stage}
              type="button"
              aria-pressed={values.stage === stage}
              onClick={() => set("stage", stage)}
              className={cn(
                "rounded-control min-h-11 border px-4 text-sm font-semibold transition-colors",
                values.stage === stage
                  ? "border-primary bg-primary text-background"
                  : "border-border bg-background text-text hover:border-primary/40",
              )}
            >
              {clientStageLabel[stage]}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className={label} htmlFor="client-notes">
          Private notes
        </label>
        <textarea
          id="client-notes"
          rows={5}
          maxLength={4000}
          value={values.notes}
          onChange={(e) => set("notes", e.target.value)}
          className={cn(field, "py-3")}
          placeholder="Contract dates, login contacts, special rules. Never add patient information."
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={busy}
          className="bg-primary text-background hover:bg-secondary rounded-control inline-flex min-h-11 items-center gap-2 px-5 text-sm font-semibold transition-colors disabled:opacity-50"
        >
          {busy ? (
            <LoaderCircle aria-hidden className="size-4 animate-spin" />
          ) : (
            <Check aria-hidden className="size-4" />
          )}
          {clientId ? "Save changes" : "Add client"}
        </button>
        {clientId && (
          <button
            type="button"
            onClick={() => void remove()}
            disabled={busy}
            className="border-border text-danger hover:border-danger rounded-control inline-flex min-h-11 items-center gap-2 border px-4 text-sm font-semibold"
          >
            <Trash2 aria-hidden className="size-4" /> Delete
          </button>
        )}
        <p role="status" className="text-text-muted text-sm">
          {message}
        </p>
      </div>
    </form>
  );
}
