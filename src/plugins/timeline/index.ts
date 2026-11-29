/**
 * Descriptor for the local timeline plugin, registered in astro.config.mjs.
 * Custom Portable Text blocks need a native (trusted) plugin, and EmDash
 * imports `createPlugin` from `entrypoint` at build time.
 */
import { fileURLToPath } from "node:url";

export function timelinePlugin() {
	return {
		id: "timeline",
		version: "0.1.0",
		format: "native" as const,
		entrypoint: fileURLToPath(new URL("./plugin.ts", import.meta.url)),
		options: {},
	};
}
