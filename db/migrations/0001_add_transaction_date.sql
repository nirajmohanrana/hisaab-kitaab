ALTER TABLE `expense_records` ADD `transaction_date` integer DEFAULT 0 NOT NULL;--> statement-breakpoint
UPDATE `expense_records` SET `transaction_date` = `created_at`;--> statement-breakpoint
CREATE INDEX `expense_records_transaction_date_idx` ON `expense_records` (`transaction_date`);--> statement-breakpoint
ALTER TABLE `income_records` ADD `transaction_date` integer DEFAULT 0 NOT NULL;--> statement-breakpoint
UPDATE `income_records` SET `transaction_date` = `created_at`;--> statement-breakpoint
CREATE INDEX `income_records_transaction_date_idx` ON `income_records` (`transaction_date`);--> statement-breakpoint
ALTER TABLE `transfer_records` ADD `transaction_date` integer DEFAULT 0 NOT NULL;--> statement-breakpoint
UPDATE `transfer_records` SET `transaction_date` = `created_at`;--> statement-breakpoint
CREATE INDEX `transfer_records_transaction_date_idx` ON `transfer_records` (`transaction_date`);
