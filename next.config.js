/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import path from "node:path";
import { fileURLToPath } from "node:url";

import "./src/env.js";

const root = path.dirname(fileURLToPath(import.meta.url));

/** @type {import("next").NextConfig} */
const config = {
	// A lockfile in the home directory was being chosen as the workspace root.
	turbopack: {
		root,
	},
	async rewrites() {
		return {
			// Checked before the App Router, so `/` is the static page in `public/`.
			beforeFiles: [
				{
					source: "/",
					destination: "/index.html",
				},
			],
		};
	},
};

export default config;
