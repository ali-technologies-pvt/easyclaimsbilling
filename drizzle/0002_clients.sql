CREATE TABLE `clients` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`practice` text NOT NULL,
	`contact_name` text NOT NULL,
	`email` text NOT NULL,
	`phone` text,
	`specialty` text,
	`ehr` text,
	`plan` text,
	`stage` text DEFAULT 'onboarding' NOT NULL,
	`notes` text,
	`source_lead` text,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch()) NOT NULL
);
--> statement-breakpoint
CREATE INDEX `clients_stage_idx` ON `clients` (`stage`);
