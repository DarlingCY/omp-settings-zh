# omp-settings-zh

将 omp 设置面板（`/settings`）的内置设置项文案汉化为简体中文的扩展插件。

## 原理

omp 的全部内置设置项在 `@oh-my-pi/pi-coding-agent/config/registry` 中注册，每个 `Setting` 持有 `definition.ui` 元数据（`label` / `description` / `warning` / `group` / `options[]`）；设置面板每次打开时重新读取这些元数据渲染。本扩展在加载时把 `zh-CN.ts` 词典中的中文文案写回 `definition.ui`，面板即显示中文。`id`、选项 `value`、`condition` 等逻辑字段不受影响，搜索仍可用英文设置 id 命中。

- 适配 omp 19.4.0：覆盖 502 个内置设置项、分组标题、风险提示和 800 个静态选项的文案。产品名和技术名词按需保留英文。
- 不覆盖：页签标题、搜索提示、布尔值等宿主界面文案，运行时生成的选项（如主题名称），以及 10 条包含实时按键提示的动态说明。设置 ID 和配置值保持不变。

## 安装

```bash
omp install github:DarlingCY/omp-settings-zh
```

或手动安装（无需 git）：

```bash
mkdir -p ~/.omp/agent/extensions/omp-settings-zh
cp index.ts zh-CN.ts ~/.omp/agent/extensions/omp-settings-zh/
```

重启 omp 后生效。卸载即删除该目录。

## 目录结构

- `index.ts` — 扩展入口：遍历注册表，套用词典。
- `zh-CN.ts` — 中文词典（生成物，勿手工编辑）。
- `build/` — 词典生成工具链：
  - `inspect.ts` 探针扩展：导出宿主注册表到 `build/registry-dump.json`；
  - `catalog.json` / `slice-*.json` 英文原文目录切片，`zh-*.json` 对应译文；
  - `merge.mjs` 合并译文与分组译名生成 `zh-CN.ts`。

## 重新生成词典（omp 升级后）

1. 先停用本插件，再运行 `omp --mode rpc -e ./build/inspect.ts --no-session`（stdin 保持打开几秒），导出未翻译的注册表。
2. 按设置 ID 对照 `build/catalog.json` 检查变化，更新对应的 `build/zh-*.json` 译文；新分组补入 `build/merge.mjs`。选项键使用宿主原始 `value`。
3. 运行 `node build/merge.mjs` 生成新的 `zh-CN.ts`，重新安装后打开 `/settings` 核对。

词典条目按设置 id 匹配：宿主新增或改名时未命中的条目静默保持英文，不会导致加载失败。
