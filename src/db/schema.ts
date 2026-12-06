import { index, integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

/** Seconds since the Unix epoch, filled in by the database when a row is created. */
const createdAt = () =>
  integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`);

/** No patient information is ever stored. Only business contact details. */
export const contactSubmissions = sqliteTable("contact_submissions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  practice: text("practice").notNull(),
  specialty: text("specialty"),
  message: text("message"),
  /** Lead handling, set from the admin app: new, contacted or closed. */
  status: text("status").notNull().default("new"),
  notes: text("notes"),
  /** Random id of the browsing session that sent the form (no personal data). */
  visitorId: text("visitor_id"),
  createdAt: createdAt(),
});

export const demoRequests = sqliteTable("demo_requests", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  practice: text("practice").notNull(),
  specialty: text("specialty"),
  message: text("message"),
  status: text("status").notNull().default("new"),
  notes: text("notes"),
  visitorId: text("visitor_id"),
  createdAt: createdAt(),
});

export const newsletterSubscribers = sqliteTable(
  "newsletter_subscribers",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    email: text("email").notNull(),
    createdAt: createdAt(),
  },
  (table) => [uniqueIndex("newsletter_subscribers_email_idx").on(table.email)],
);

/** One row per visitor and route per time window. Old rows are cleaned up as new ones arrive. */
export const rateLimits = sqliteTable(
  "rate_limits",
  {
    key: text("key").primaryKey(),
    count: integer("count").notNull().default(0),
    windowStart: integer("window_start").notNull(),
  },
  (table) => [index("rate_limits_window_idx").on(table.windowStart)],
);

/**
 * One row per browsing session (a random id kept in the tab, never a cookie, never an IP address).
 * `lastSeen` drives the "live now" view in the admin app.
 */
export const visitorSessions = sqliteTable(
  "visitor_sessions",
  {
    id: text("id").primaryKey(),
    firstSeen: integer("first_seen").notNull(),
    lastSeen: integer("last_seen").notNull(),
    country: text("country"),
    region: text("region"),
    city: text("city"),
    device: text("device"),
    browser: text("browser"),
    referrer: text("referrer"),
    landingPath: text("landing_path").notNull(),
    currentPath: text("current_path").notNull(),
    pageviews: integer("pageviews").notNull().default(1),
  },
  (table) => [index("visitor_sessions_last_seen_idx").on(table.lastSeen)],
);

export const pageviews = sqliteTable(
  "pageviews",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    sessionId: text("session_id").notNull(),
    path: text("path").notNull(),
    at: integer("at").notNull(),
  },
  (table) => [
    index("pageviews_session_idx").on(table.sessionId),
    index("pageviews_at_idx").on(table.at),
  ],
);

/** Phones and browsers of the people who run the admin app and want alerts. */
export const pushSubscriptions = sqliteTable("push_subscriptions", {
  endpoint: text("endpoint").primaryKey(),
  p256dh: text("p256dh").notNull(),
  auth: text("auth").notNull(),
  email: text("email"),
  createdAt: createdAt(),
});

/** Small key/value store for admin settings, for example whether visitor alerts are on. */
export const adminSettings = sqliteTable("admin_settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
});

/**
 * Practices that signed up. Business contact details only, never patient information.
 * Created by hand in the admin app or converted from a lead.
 */
export const clients = sqliteTable(
  "clients",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    practice: text("practice").notNull(),
    contactName: text("contact_name").notNull(),
    email: text("email").notNull(),
    phone: text("phone"),
    specialty: text("specialty"),
    ehr: text("ehr"),
    /** Agreed service or fee, free text, for example "Full billing, 2.99%". */
    plan: text("plan"),
    /** onboarding, active, paused or ended. */
    stage: text("stage").notNull().default("onboarding"),
    notes: text("notes"),
    /** Lead this client came from, for example "demo-5". */
    sourceLead: text("source_lead"),
    createdAt: createdAt(),
    updatedAt: integer("updated_at", { mode: "timestamp" })
      .notNull()
      .default(sql`(unixepoch())`),
  },
  (table) => [index("clients_stage_idx").on(table.stage)],
);
