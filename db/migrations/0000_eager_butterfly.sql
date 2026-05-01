CREATE TABLE `account_types` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `account_types_name_unique_idx` ON `account_types` (`name`);--> statement-breakpoint
CREATE TABLE `accounts` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`type_id` integer NOT NULL,
	`initial_amount` integer NOT NULL,
	`current_balance` integer NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`type_id`) REFERENCES `account_types`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `accounts_type_id_idx` ON `accounts` (`type_id`);--> statement-breakpoint
CREATE INDEX `accounts_name_idx` ON `accounts` (`name`);--> statement-breakpoint
CREATE TABLE `expense_categories` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`description` text,
	`parent_id` integer,
	`budget` integer NOT NULL,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`parent_id`) REFERENCES `expense_categories`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `expense_categories_parent_id_idx` ON `expense_categories` (`parent_id`);--> statement-breakpoint
CREATE INDEX `expense_categories_name_idx` ON `expense_categories` (`name`);--> statement-breakpoint
CREATE TABLE `expense_records` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`description` text,
	`amount` integer NOT NULL,
	`date` integer NOT NULL,
	`notes` text,
	`category_id` integer NOT NULL,
	`account_id` integer NOT NULL,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`category_id`) REFERENCES `expense_categories`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`account_id`) REFERENCES `accounts`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `expense_records_date_idx` ON `expense_records` (`date`);--> statement-breakpoint
CREATE INDEX `expense_records_category_id_idx` ON `expense_records` (`category_id`);--> statement-breakpoint
CREATE INDEX `expense_records_account_id_idx` ON `expense_records` (`account_id`);--> statement-breakpoint
CREATE TABLE `goals` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`initial_amount` integer NOT NULL,
	`current_amount` integer NOT NULL,
	`target_amount` integer NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `goals_name_idx` ON `goals` (`name`);--> statement-breakpoint
CREATE INDEX `goals_created_at_idx` ON `goals` (`created_at`);--> statement-breakpoint
CREATE TABLE `income_categories` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`description` text,
	`parent_id` integer,
	`amount` integer NOT NULL,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`parent_id`) REFERENCES `income_categories`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `income_categories_parent_id_idx` ON `income_categories` (`parent_id`);--> statement-breakpoint
CREATE INDEX `income_categories_name_idx` ON `income_categories` (`name`);--> statement-breakpoint
CREATE TABLE `income_records` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`description` text,
	`amount` integer NOT NULL,
	`date` integer NOT NULL,
	`notes` text,
	`category_id` integer NOT NULL,
	`account_id` integer NOT NULL,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`category_id`) REFERENCES `income_categories`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`account_id`) REFERENCES `accounts`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `income_records_date_idx` ON `income_records` (`date`);--> statement-breakpoint
CREATE INDEX `income_records_category_id_idx` ON `income_records` (`category_id`);--> statement-breakpoint
CREATE INDEX `income_records_account_id_idx` ON `income_records` (`account_id`);--> statement-breakpoint
CREATE TABLE `subscriptions` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`description` text,
	`status` text NOT NULL,
	`amount` integer NOT NULL,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `subscriptions_status_idx` ON `subscriptions` (`status`);--> statement-breakpoint
CREATE INDEX `subscriptions_created_at_idx` ON `subscriptions` (`created_at`);--> statement-breakpoint
CREATE TABLE `transfer_records` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`description` text,
	`date` integer NOT NULL,
	`from_account_id` integer NOT NULL,
	`to_account_id` integer NOT NULL,
	`amount` integer NOT NULL,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`from_account_id`) REFERENCES `accounts`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`to_account_id`) REFERENCES `accounts`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `transfer_records_date_idx` ON `transfer_records` (`date`);--> statement-breakpoint
CREATE INDEX `transfer_records_from_account_id_idx` ON `transfer_records` (`from_account_id`);--> statement-breakpoint
CREATE INDEX `transfer_records_to_account_id_idx` ON `transfer_records` (`to_account_id`);