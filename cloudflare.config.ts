import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "octostalker",
		compatibilityDate: "2025-08-21",
		workersDev: true,
		observability: { enabled: true },
	},
});
