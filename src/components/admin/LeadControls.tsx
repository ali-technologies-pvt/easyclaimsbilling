"use client";

import { Check, LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { LeadStatus } from "@/lib/admin/leads";
import { cn } from "@/lib/utils";

const options: { value: LeadStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "closed", label: "Closed" },
];

export function LeadControls({
  leadKey,
  status: initialStatus,
  notes: initialNotes,
}: {
  leadKey: string;
  status: LeadStatus;
  notes: string;
}) {
  const router = useRouter();
  const [status, setStatus] = useState(initialStatus);
  const [notes, setNotes] = useState(initialNotes);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function save(body: { status?: LeadStatus; notes?: string }, done: string) {
    setBusy(true);
    setMessage(null);
    try {
      const response = await fetch(`/admin/api/leads/${leadKey}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new Error("failed");
      setMessage(done);
      router.refresh();
    } catch {
      setMessage("Could not save. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="text-text mb-2 text-sm font-semibold" id="status-label">
          Status
        </p>
        <div role="group" aria-labelledby="status-label" className="flex flex-wrap gap-2">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              disabled={busy}
              aria-pressed={status === option.value}
              onClick={() => {
                setStatus(option.value);
                void save({ status: option.value }, "Status saved.");
              }}
              className={cn(
                "rounded-control min-h-11 border px-4 text-sm font-semibold transition-colors",
                status === option.value
                  ? "border-primary bg-primary text-background"
                  : "border-border bg-background text-text hover:border-primary/40",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="notes" className="text-text mb-2 block text-sm font-semibold">
          Private notes
        </label>
        <textarea
          id="notes"
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          maxLength={2000}
          rows={4}
          className="border-border bg-background text-text focus-visible:border-accent rounded-control w-full border p-3 text-base"
          placeholder="Call summary, next step, anything the team should know."
        />
        <div className="mt-2 flex items-center gap-3">
          <button
            type="button"
            disabled={busy || notes === initialNotes}
            onClick={() => void save({ notes }, "Notes saved.")}
            className="bg-primary text-background hover:bg-secondary rounded-control inline-flex min-h-11 items-center gap-2 px-5 text-sm font-semibold transition-colors disabled:opacity-50"
          >
            {busy ? (
              <LoaderCircle aria-hidden className="size-4 animate-spin" />
            ) : (
              <Check aria-hidden className="size-4" />
            )}
            Save notes
          </button>
          <p role="status" className="text-text-muted text-sm">
            {message}
          </p>
        </div>
      </div>
    </div>
  );
}
