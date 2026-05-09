ALTER TABLE `accounts` ADD `icon` text DEFAULT 'wallet' NOT NULL;--> statement-breakpoint
ALTER TABLE `expense_categories` ADD `icon` text DEFAULT 'expense' NOT NULL;--> statement-breakpoint
ALTER TABLE `income_categories` ADD `icon` text DEFAULT 'income' NOT NULL;--> statement-breakpoint
ALTER TABLE `subscriptions` ADD `icon` text DEFAULT 'subscription' NOT NULL;