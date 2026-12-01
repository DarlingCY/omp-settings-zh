/**
 * Merge translated slices (build/zh-N.json) + English group names into zh-CN.ts.
 * Source of truth for per-setting English group text: registry-dump.json (runtime probe).
 * Run: node build/merge.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";

const GROUPS = {
	"Isolation": "隔离",
	"Subagents": "子代理",
	"Display": "显示",
	"Skills": "技能",
	"Commands & Skills": "命令与技能",
	"Extensions": "扩展",
	"Services": "服务",
	"Prompt": "提示词",
	"General": "通用",
	"Compaction": "上下文压缩",
	"Experimental": "实验性",
	"Auto-Learn": "自动学习",
	"Bash": "Bash",
	"Editing": "编辑",
	"Eval & Runtimes": "Eval 与运行时",
	"LSP": "LSP",
	"Output Limits": "输出限制",
	"Reading": "读取",
	"Read Summaries": "读取摘要",
	"Approvals": "审批",
	"Available Tools": "可用工具",
	"Todos": "待办",
	"Grep & Browser": "Grep 与浏览器",
	"Find": "查找",
	"Computer": "计算机",
	"Execution": "执行",
	"GitHub": "GitHub",
	"Discovery & MCP": "发现与 MCP",
	"Developer": "开发者",
	"Startup & Updates": "启动与更新",
	"Git": "Git",
	"Theme": "主题",
	"Composer": "输入框",
	"Status Line": "状态栏",
	"Images": "图片",
	"Input": "输入",
	"Magic Keywords": "魔法关键词",
	"Notifications": "通知",
	"Vision": "视觉",
	"Power": "电源",
	"Prewalk": "预检",
	"Thinking": "思考",
	"Sampling": "采样",
	"Retry & Fallback": "重试与回退",
	"Fireworks": "Fireworks",
	"Tiny Model": "小型模型",
	"Agent": "代理",
	"Protocol": "协议",
	"Timeouts": "超时",
	"Advisor": "顾问",
	"Sharpshooter": "Sharpshooter",
	"Mnemopi": "Mnemopi",
	"Hindsight": "Hindsight",
	"Rules (TTSR)": "规则 (TTSR)",
	"Modes": "模式",
	"Disassembler": "反汇编器",
	"IDA Pro": "IDA Pro",
	"Ghidra": "Ghidra",
	"Binary Ninja": "Binary Ninja",
	"Privacy": "隐私",
	"Collab": "协作",
	"Speech": "语音",
	"Stream": "流式输出",
};

/** 人工润色：模型翻译中保留英文、但实际可译的少量标签。 */
const OVERRIDES = {
	"collab.webUrl": { label: "Web UI 地址" },
	"hindsight.apiUrl": { label: "Hindsight API 地址" },
	"vault.enabled": { label: "Obsidian 仓库" },
};

const merged = {};

const dump = JSON.parse(readFileSync(new URL("./registry-dump.json", import.meta.url), "utf8"));
const enGroup = {};
for (const h of dump.defs) {
	const ui = (h.__def ?? h.definition)?.ui;
	if (ui?.group) enGroup[h.id] = ui.group;
}

let issues = [];
for (let i = 0; i < 10; i++) {
	const slice = JSON.parse(readFileSync(new URL(`./zh-${i}.json`, import.meta.url), "utf8"));
	for (const [id, entry] of Object.entries(slice)) {
		if (merged[id]) issues.push(`duplicate id: ${id}`);
		const out = {};
		const g = enGroup[id];
		if (g) {
			if (GROUPS[g] === undefined) issues.push(`untranslated group: ${g} (${id})`);
			out.group = GROUPS[g] ?? g;
		}
		if (entry.label) out.label = entry.label;
		if (entry.description) out.description = entry.description;
		if (entry.warning) out.warning = entry.warning;
		if (Array.isArray(entry.options) && entry.options.length) {
			out.options = {};
			for (const o of entry.options) out.options[o.value] = { label: o.label, ...(o.description ? { description: o.description } : {}) };
		}
		Object.assign(out, OVERRIDES[id] ?? {});
		merged[id] = out;
	}
}
if (issues.length) {
	console.error(issues.join("\n"));
	process.exit(1);
}

const header = `// 由 build/merge.mjs 从 build/zh-*.json 合并生成；请勿手工编辑。
// 重新生成：先运行 registry 探针得到 registry-dump.json，再翻译 slices，最后 node build/merge.mjs。

export interface OptionZh {
\tlabel?: string;
\tdescription?: string;
}

export interface SettingZh {
\tgroup?: string;
\tlabel?: string;
\tdescription?: string;
\twarning?: string;
\toptions?: Record<string, OptionZh>;
}

export const zhCN: {
\tgroups: Record<string, string>;
\tsettings: Record<string, SettingZh>;
} = `;

const body = JSON.stringify({ groups: GROUPS, settings: merged }, null, "\t") + ";\n";
writeFileSync(new URL("../zh-CN.ts", import.meta.url), header + body);
console.log(`merged ${Object.keys(merged).length} settings -> zh-CN.ts (${(header + body).length} bytes)`);
