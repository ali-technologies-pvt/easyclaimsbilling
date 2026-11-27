CREATE TABLE `admin_settings` (
	`key` text PRIMARY KEY NOT NULL,
	`value` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `pageviews` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`session_id` text NOT NULL,
	`path` text NOT NULL,
	`at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `pageviews_session_idx` ON `pageviews` (`session_id`);--> statement-breakpoint
CREATE INDEX `pageviews_at_idx` ON `pageviews` (`at`);--> statement-breakpoint
CREATE TABLE `push_subscriptions` (
	`endpoint` text PRIMARY KEY NOT NULL,
	`p256dh` text NOT NULL,
	`auth` text NOT NULL,
	`email` text,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `visitor_sessions` (
	`id` text PRIMARY KEY NOT NULL,
	`first_seen` integer NOT NULL,
	`last_seen` integer NOT NULL,
	`country` text,
	`region` text,
	`city` text,
	`device` text,
	`browser` text,
	`referrer` text,
	`landing_path` text NOT NULL,
	`current_path` text NOT NULL,
	`pageviews` integer DEFAULT 1 NOT NULL
);
--> statement-breakpoint
CREATE INDEX `visitor_sessions_last_seen_idx` ON `visitor_sessions` (`last_seen`);--> statement-breakpoint
ALTER TABLE `contact_submissions` ADD `status` text DEFAULT 'new' NOT NULL;--> statement-breakpoint
ALTER TABLE `contact_submissions` ADD `notes` text;--> statement-breakpoint
ALTER TABLE `contact_submissions` ADD `visitor_id` text;--> statement-breakpoint
ALTER TABLE `demo_requests` ADD `status` text DEFAULT 'new' NOT NULL;--> statement-breakpoint
ALTER TABLE `demo_requests` ADD `notes` text;--> statement-breakpoint
ALTER TABLE `demo_requests` ADD `visitor_id` text;