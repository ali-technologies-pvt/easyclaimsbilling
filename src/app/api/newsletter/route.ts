import { newsletterSubscribers } from "@/db/schema";
import { sendNotification } from "@/lib/email";
import { handleFormPost, methodNotAllowed } from "@/lib/forms";
import { newsletterSchema } from "@/lib/validators/newsletter";

export async function POST(request: Request) {
  return handleFormPost({
    request,
    route: "newsletter",
    schema: newsletterSchema,
    save: async (db, d) => {
      // A repeat sign-up is not an error. The visitor sees the same thank-you.
      await db
        .insert(newsletterSubscribers)
        .values({ email: d.email.toLowerCase() })
        .onConflictDoNothing();
    },
    alert: (d) => ({
      title: "New newsletter subscriber",
      body: d.email,
      url: "/admin/subscribers",
      tag: "subscriber",
    }),
    notify: (d) =>
      sendNotification({
        subject: "New newsletter subscriber",
        fields: [["Email", d.email]],
      }),
  });
}

export const GET = methodNotAllowed;
