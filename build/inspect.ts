import { all } from "@oh-my-pi/pi-coding-agent/config/registry";
import { writeFileSync } from "node:fs";

type Rec = Record<string, unknown>;

function shallow(source: unknown): Rec {
	const out: Rec = {};
	if (source && typeof source === "object") {
		for (const k of Object.keys(source as Rec)) {
			const v = (source as Rec)[k];
			out[k] = typeof v === "function" ? "<function>" : v;
		}
	}
	return out;
}

export default function () {
	try {
		const defs = all().map((h: unknown) => {
			const out = shallow(h);
			const d = (h as Rec | undefined | null)?.def ?? (h as Rec | undefined | null)?.definition;
			if (d && typeof d === "object") out.__def = shallow(d);
			return out;
		});
		writeFileSync(
			new URL("./registry-dump.json", import.meta.url),
			JSON.stringify({ count: defs.length, defs }, null, 1),
		);
	} catch (e) {
		writeFileSync(
			new URL("./registry-dump.json", import.meta.url),
			"ERROR: " + String(e),
		);
	}
}
