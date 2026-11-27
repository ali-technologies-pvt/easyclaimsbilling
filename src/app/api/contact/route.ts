import { contactSubmissions } from "@/db/schema";
import { sendNotification } from "@/lib/email";
import { handleFormPost, methodNotAllowed } from "@/lib/forms";
import { clean } from "@/lib/security";
import { contactSchema } from "@/lib/validators/contact";

export async function POST(request: Request) {
  return handleFormPost({
    request,
    route: "contact",
    schema: contactSchema,
    save: async (db, d) => {
      const row = await db
        .insert(contactSubmissions)
        .values({
          name: clean(d.name) ?? "",
          email: d.email.toLowerCase(),
          phone: clean(d.phone),
          practice: clean(d.practice) ?? "",
          specialty: clean(d.specialty),
          message: clean(d.message),
          visitorId: d.visitorId,
        })
        .returning({ id: contactSubmissions.id })
        .get();
      return row.id;
    },
    alert: (d, id) => ({
      title: "New contact message",
      body: `${clean(d.name)} · ${clean(d.practice)}`,
      url: `/admin/leads/contact-${id}`,
      tag: "lead",
    }),
    notify: (d) =>
      sendNotification({
        subject: `New contact message from ${clean(d.name)}`,
        fields: [
          ["Name", clean(d.name)],
          ["Email", d.email],
          ["Phone", clean(d.phone)],
          ["Practice", clean(d.practice)],
          ["Specialty", clean(d.specialty)],
          ["Message", clean(d.message)],
        ],
      }),
  });
}

export const GET = methodNotAllowed;
