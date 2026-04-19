CREATE TABLE `food_logs` (
	`id` text PRIMARY KEY NOT NULL,
	`logged_at` integer NOT NULL,
	`raw_text` text NOT NULL,
	`title` text NOT NULL,
	`kcal` integer NOT NULL,
	`carbs_g` integer NOT NULL,
	`protein_g` integer NOT NULL,
	`fat_g` integer NOT NULL,
	`serving_text` text NOT NULL,
	`source` text DEFAULT 'llm' NOT NULL,
	`llm_provider` text,
	`model` text
);
