/**
 * omp-settings-zh — 将 omp 设置面板的内置设置项文案替换为简体中文。
 *
 * 原理：设置注册表（`@oh-my-pi/pi-coding-agent/config/registry`）中每个
 * `Setting` 都持有 `definition.ui` 的可变引用；设置面板每次打开时由
 * `createSettingsHost()` 重新读取这些 ui 元数据渲染。本扩展在加载时把
 * 词典中的中文文案写回 `definition.ui` 的 `label` / `description` /
 * `warning` / `group` 与 `options[].label` / `options[].description`，
 * 面板即显示中文，`id`、`value`、`condition` 等逻辑字段不受影响。
 *
 * 覆盖范围：全部内置设置项（含分组标题与选项文案）。少数宿主以 getter
 * 动态生成 `description`（嵌入实时按键提示）的设置保留英文原文；
 * 设置面板自身的骨架文案（页签标题、搜索占位符、On/Off 开关值等）位于
 * 宿主内部 UI 模块，不在设置元数据内，本插件不改动。
 */
import "@oh-my-pi/pi-coding-agent/config/all-settings";
import { all } from "@oh-my-pi/pi-coding-agent/config/registry";
import { zhCN } from "./zh-CN";

/**
 * 宿主部分设置的 `description` 是动态 getter（如嵌入实时按键提示），
 * 属性只读。目标属性只读或为 getter 时跳过写入，保留宿主动态文案。
 */
function canAssign(obj: object, key: string): boolean {
	const d = Object.getOwnPropertyDescriptor(obj, key);
	return d === undefined || d.writable === true || d.set !== undefined;
}

export default function (): void {
	const dictionary = zhCN.settings;
	let applied = 0;
	for (const handle of all()) {
		const zh = dictionary[handle.id];
		const ui = handle.ui;
		if (!zh || !ui) continue;

		if (zh.group !== undefined && canAssign(ui, "group")) ui.group = zh.group;
		if (zh.label !== undefined && canAssign(ui, "label")) ui.label = zh.label;
		if (zh.description !== undefined && canAssign(ui, "description")) ui.description = zh.description;
		if (zh.warning !== undefined && canAssign(ui, "warning")) ui.warning = zh.warning;

		const translations = zh.options;
		const options = ui.options;
		if (translations && options && options !== "runtime") {
			// 多个设置可能共用同一组选项，不能修改原始数组中的对象。
			ui.options = options.map(opt => {
				const tr = translations[opt.value];
				return tr ? { ...opt, ...tr } : opt;
			});
		}
		applied++;
	}

	// 词典与宿主版本可能错位：条目对不上时静默跳过，仅在明显失配时提示。
	if (applied === 0 && Object.keys(dictionary).length > 0) {
		console.error(
			`omp-settings-zh: no settings matched (host registry has ${all().length} settings, dictionary has ${Object.keys(dictionary).length})`,
		);
	}
}
