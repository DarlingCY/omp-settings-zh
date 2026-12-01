// 由 build/merge.mjs 从 build/zh-*.json 合并生成；请勿手工编辑。
// 重新生成：先运行 registry 探针得到 registry-dump.json，再翻译 slices，最后 node build/merge.mjs。

export interface OptionZh {
	label?: string;
	description?: string;
}

export interface SettingZh {
	group?: string;
	label?: string;
	description?: string;
	warning?: string;
	options?: Record<string, OptionZh>;
}

export const zhCN: {
	groups: Record<string, string>;
	settings: Record<string, SettingZh>;
} = {
	"groups": {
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
		"Stream": "流式输出"
	},
	"settings": {
		"task.isolation.enabled": {
			"group": "隔离",
			"label": "允许隔离子代理",
			"description": "允许通过 `isolated: true` 为单个任务启用隔离；未设置的任务在共享检出中运行"
		},
		"isolation.backend": {
			"group": "隔离",
			"label": "隔离后端",
			"description": "用于子代理隔离和工作区克隆的后端",
			"options": {
				"auto": {
					"label": "自动",
					"description": "找到 ovnfs 时，隔离子代理和 `/wt` 使用 ovnfs 检出；否则（以及其他工作区）由 PAL 选择最合适的可用后端"
				},
				"apfs": {
					"label": "APFS",
					"description": "macOS clonefile reflink（APFS）"
				},
				"btrfs": {
					"label": "btrfs",
					"description": "btrfs 子卷快照"
				},
				"zfs": {
					"label": "ZFS",
					"description": "ZFS 快照 + 克隆"
				},
				"reflink": {
					"label": "Reflink",
					"description": "Linux FICLONE 逐文件 reflink"
				},
				"overlayfs": {
					"label": "Overlayfs",
					"description": "Linux 内核 overlay（或回退到 fuse-overlayfs）"
				},
				"projfs": {
					"label": "ProjFS",
					"description": "Windows Projected File System"
				},
				"block-clone": {
					"label": "块克隆",
					"description": "Windows FSCTL_DUPLICATE_EXTENTS_TO_FILE（NTFS/ReFS）"
				},
				"rcopy": {
					"label": "递归复制",
					"description": "可用时使用 git worktree，否则递归复制"
				}
			}
		},
		"worktree.clone": {
			"group": "隔离",
			"label": "将检出克隆到工作区",
			"description": "来自 `github pr_checkout` 和 bash 中 `git worktree add` 的新工作区以当前检出的写时复制克隆启动，以便被忽略的文件一并带入：构建产物（node_modules、target）以及 .env 文件和签名密钥等被忽略的机密；文件系统无法克隆时回退为普通检出"
		},
		"worktree.cleanSource": {
			"group": "隔离",
			"label": "在 /wt 时清理源检出",
			"description": "使用 `/wt` 创建工作区时，在迁移完成后重置原检出中的已跟踪改动并删除未跟踪文件"
		},
		"worktree.onStart": {
			"group": "隔离",
			"label": "启动时创建工作区",
			"description": "新交互会话是否在新的链接工作区中启动",
			"options": {
				"off": {
					"label": "关闭",
					"description": "在当前检出中启动"
				},
				"ask": {
					"label": "询问",
					"description": "会话启动时询问"
				},
				"create": {
					"label": "创建",
					"description": "始终在 `wt/*` 分支的新工作区中启动"
				}
			}
		},
		"worktree.onExit": {
			"group": "隔离",
			"label": "退出时处理工作区",
			"description": "退出时如何处理自 omp 启动以来创建的工作区（启动时或通过 `/wt` 创建）",
			"options": {
				"keep": {
					"label": "保留",
					"description": "保留工作区不动"
				},
				"ask": {
					"label": "询问",
					"description": "退出时询问"
				},
				"remove": {
					"label": "移除",
					"description": "移除干净的工作区；存在未提交改动或新提交时询问。被 Git 忽略的文件（如 `.env`）也会被删除"
				},
				"force": {
					"label": "强制移除",
					"description": "不经询问移除所有工作区，即使存在未提交改动。未提交的工作、被 Git 忽略的文件（如 `.env`）以及仅在游离 HEAD 上的提交会丢失；分支上的新提交会保留"
				}
			}
		},
		"task.isolation.apply": {
			"group": "隔离",
			"label": "应用隔离改动",
			"description": "自动将成功的隔离任务改动应用到父检出；禁用则保留补丁或分支产物"
		},
		"ovnfs.path": {
			"group": "隔离",
			"label": "ovnfs 可执行文件",
			"description": "ovnfs 可执行文件；未设置时在 PATH 中查找 `ovnfs`。找到后，ovnfs 检出（文件夹的写时复制视图，任意大小约一秒就绪）将服务于每一份独立副本：系统提示词会告知代理打开检出而不是 git worktree 或副本，并且当 `isolation.backend` 为 auto 时，隔离子代理（在允许时）在检出中运行而不是原生克隆，`/wt` 会把会话移入检出而不是链接工作区"
		},
		"task.isolation.merge": {
			"group": "隔离",
			"label": "隔离合并策略",
			"description": "如何整合隔离任务的改动（补丁应用或分支合并）",
			"options": {
				"patch": {
					"label": "补丁",
					"description": "合并差异并 git apply"
				},
				"branch": {
					"label": "分支",
					"description": "按任务提交，使用 --no-ff 合并"
				}
			}
		},
		"task.isolation.commits": {
			"group": "隔离",
			"label": "隔离提交风格",
			"description": "嵌套仓库改动的提交信息风格（通用或 AI 生成）",
			"options": {
				"generic": {
					"label": "通用",
					"description": "静态提交信息"
				},
				"ai": {
					"label": "AI",
					"description": "根据差异由 AI 生成提交信息"
				}
			}
		},
		"worktree.base": {
			"group": "隔离",
			"label": "工作区基础目录",
			"description": "代理管理的工作区的基础目录——任务隔离副本、`github` PR 检出和 `omp worktree` 清理都放在这里。未设置时使用 ~/.omp/wt。必须是绝对路径或 ~ 相对路径；相对路径会被忽略。OMP_WORKTREE_DIR 环境变量会覆盖此项。"
		},
		"task.eager": {
			"group": "子代理",
			"label": "优先任务委派",
			"description": "推动主代理委派工作的强烈程度；子代理保持模型自身的策略",
			"options": {
				"default": {
					"label": "默认",
					"description": "使用所选模型的策略；某些模型需要显式请求委派"
				},
				"preferred": {
					"label": "优先",
					"description": "在系统提示词中加入委派指引"
				},
				"always": {
					"label": "始终",
					"description": "提示词指引加上首轮委派提醒"
				}
			}
		},
		"task.autoParallel": {
			"group": "子代理",
			"label": "自动并行",
			"description": "询问通过 'judge' 角色解析的原生评审器，判断每个新的顶层提示词中哪些部分可以并发运行。需要原生评审器和 task 工具；缺失时不做任何判断。",
			"options": {
				"off": {
					"label": "关闭",
					"description": "从不拆分提示词"
				},
				"suggest": {
					"label": "建议",
					"description": "评审每个提示词并报告拆分方案，但不据此执行"
				},
				"on": {
					"label": "开启",
					"description": "当提示词可拆分为独立子任务时，指示代理并行委派它们"
				}
			}
		},
		"task.batch": {
			"group": "子代理",
			"label": "批量任务调用",
			"description": "将 task 工具切换为批量形态：一次调用携带 { context, tasks[] }——每个条目一个子代理，可指定每项独立的 agent（默认为会话生成策略代理）、每项独立隔离，以及必经前置到每个任务的必需共享上下文。当 async.enabled=true 时，每次生成作为独立后台代理运行，具有正常的空闲/停放生命周期；否则调用阻塞直到返回合并结果。禁用可恢复扁平的单一生成模式。"
		},
		"task.steps": {
			"group": "子代理",
			"label": "顺序任务步骤",
			"description": "生成任务时使用有序的 `steps` 代替单个 `task`：子代理先获得第一步，完成上一步后依次获得下一步；超过 4 步时，较早的消息会携带两条或更多。最后一步的结果即任务结果。"
		},
		"task.structured": {
			"group": "子代理",
			"label": "结构化任务结果",
			"description": "在 task 工具上暴露 outputSchema/schemaMode 并遵循代理输出模式；带模式的子代理通过 yield 工具返回结果，并按其校验。关闭：task 子代理忽略模式，但定义中设置 structured: true 的代理除外。没有模式的子代理没有 yield 工具，直接返回最终消息。Eval agent()/workpool 生成始终遵循模式。"
		},
		"task.speculativeLaunch": {
			"group": "子代理",
			"label": "投机任务启动",
			"description": "每个批量子代理在其 tasks[] 条目流式完成时立即启动，而不等待整个 task 调用完成。如果完成的调用未通过校验、被阻止或参数发生变化，已启动的代理会被中止。需要自动允许的 task 审批且无扩展工具生命周期处理器。"
		},
		"task.enableEffort": {
			"group": "子代理",
			"label": "按任务思考强度",
			"description": "在 task 生成中暴露可选的 effort 参数，允许调用方覆盖每个子代理的思考等级"
		},
		"task.perCallModel": {
			"group": "子代理",
			"label": "按调用选择模型",
			"description": "子代理调用是否可以用一个精确的 provider/model-id[@upstream][:level] 选择器选择其模型。`@upstream` 固定属于模型标识的一部分，仅聚合器支持。只接受配置已路由到的模型。项目设置可以关闭但不能开启此项，且绝不能批准模型。",
			"options": {
				"off": {
					"label": "关闭",
					"description": "拒绝 task 条目以及 eval agent()/workpool() 中的 `model`"
				},
				"eval": {
					"label": "仅 Eval",
					"description": "仅接受 eval agent() 和 workpool() 中的 `model`"
				},
				"on": {
					"label": "开启",
					"description": "接受 task 条目以及 eval agent()/workpool() 中的 `model`"
				}
			}
		},
		"task.perCallModelAllow": {
			"group": "子代理",
			"label": "按调用模型白名单",
			"description": "精确选择器：`provider/model-id`，仅对固定的 OpenRouter/Vercel 路由包含 `@upstream`（例如 `openrouter/x@y`）。设置后，按调用指定的模型也必须在此列出。空：配置授予的所有模型。项目列表只能缩小此范围。"
		},
		"task.maxConcurrency": {
			"group": "子代理",
			"label": "最大并发任务数",
			"description": "同时运行的子代理数量上限",
			"options": {
				"0": {
					"label": "不限制"
				},
				"1": {
					"label": "1 个任务"
				},
				"2": {
					"label": "2 个任务"
				},
				"4": {
					"label": "4 个任务"
				},
				"8": {
					"label": "8 个任务"
				},
				"16": {
					"label": "16 个任务"
				},
				"32": {
					"label": "32 个任务"
				},
				"64": {
					"label": "64 个任务"
				}
			}
		},
		"task.workerThreads": {
			"group": "子代理",
			"label": "子代理工作线程",
			"description": "子代理的最大工作线程数。最多 8 个并发子代理在主线程上运行；到 9 个时加入一个工作线程，之后每翻倍（18、36、72）再加一个。无子代理存活一分钟后工作线程停止；0 表示所有子代理都留在主线程",
			"options": {
				"0": {
					"label": "仅主线程"
				},
				"1": {
					"label": "最多 1 个工作线程"
				},
				"2": {
					"label": "最多 2 个工作线程"
				},
				"4": {
					"label": "最多 4 个工作线程",
					"description": "默认"
				},
				"8": {
					"label": "最多 8 个工作线程"
				}
			}
		},
		"task.enableLsp": {
			"group": "子代理",
			"label": "子代理中的 LSP 编辑检查",
			"description": "对子代理的编辑运行 LSP 格式化和诊断。默认关闭以降低子代理开销；无论哪种情况它们仍可使用 lsp 工具。"
		},
		"task.crossInstance": {
			"group": "子代理",
			"label": "跨实例代理消息",
			"description": "允许本机其他 omp 实例读取代理输出并发送可唤醒代理的消息"
		},
		"task.maxRecursionDepth": {
			"group": "子代理",
			"label": "最大任务递归",
			"description": "允许的子代理代数，从本会话计起：0 完全禁用子代理，1 允许本会话生成但不允许其子代理",
			"options": {
				"0": {
					"label": "禁用"
				},
				"1": {
					"label": "单层"
				},
				"2": {
					"label": "双层"
				},
				"3": {
					"label": "三层"
				},
				"-1": {
					"label": "不限制"
				}
			}
		},
		"task.maxRuntimeMs": {
			"group": "子代理",
			"label": "子代理最长运行时间",
			"description": "每个子代理的硬性实际时间限制（毫秒）。0 禁用。作为纵深防御，应对绕过推理层看门狗的服务商端流挂起；触发带 'timed out' 原因的常规子代理中止。",
			"options": {
				"0": {
					"label": "不限制",
					"description": "默认"
				},
				"300000": {
					"label": "5 分钟"
				},
				"900000": {
					"label": "15 分钟"
				},
				"1800000": {
					"label": "30 分钟"
				},
				"3600000": {
					"label": "1 小时"
				}
			}
		},
		"task.completionProbe": {
			"group": "子代理",
			"label": "子代理完成度探测",
			"description": "通过类似 /btw 的缓存旁路请求，让工作中的子代理估算其任务完成度：在再运行 2、5、10 和 30 分钟时询问，之后每小时一次。估算结果显示在 wait 和 task 视图中的子代理旁边。仅询问交互式会话主代理生成的子代理；print、RPC、ACP 和 SDK 运行从不探测。"
		},
		"task.agentIdleTtlMs": {
			"group": "子代理",
			"label": "代理空闲 TTL",
			"description": "空闲子代理在内存中保持存活多久后被停放到磁盘（毫秒）。被停放的代理在收到消息或恢复时自动复活。0 表示空闲代理保持存活直到退出。"
		},
		"task.softRequestBudget": {
			"group": "子代理",
			"label": "子代理软请求预算",
			"description": "每个子代理的软请求预算（每次运行的助手请求数）。超过后会注入收尾提醒（见 task.softRequestBudgetNotice）；达到预算的 1.5 倍时运行被强制停止，代理必须交回部分发现。0 禁用该保护。内置 scout/sonic 代理的上限更低，低于该上限的值仍会对其生效。task.agentSoftRequestBudget 条目会为其指定的代理替换此预算。",
			"options": {
				"0": {
					"label": "禁用"
				},
				"90": {
					"label": "90 次请求"
				},
				"150": {
					"label": "150 次请求"
				},
				"200": {
					"label": "200 次请求",
					"description": "默认"
				}
			}
		},
		"task.softRequestBudgetNotice": {
			"group": "子代理",
			"label": "软请求预算提醒",
			"description": "当子代理超过软请求预算时注入一条引导提醒，要求它在 1.5 倍强制让出停止前收尾。"
		},
		"task.maxEffort": {
			"group": "子代理",
			"label": "每次生成的最大思考强度",
			"description": "task 工具每次生成的 effort 提示或按调用模型所允许的最大推理强度。显式的 `:level` 会被钳制为不超过此上限的最高受支持强度，省略的 `:level` 继承代理的思考等级并按此值封顶；冷恢复会重新应用上限。未设置时，`:inherit` 和 `:off` 保持其原有含义。按调用指定的模型必须支持不超过此上限的强度；默认保留模型的完整范围。",
			"options": {
				"minimal": {
					"label": "极低",
					"description": "非常简短的推理（约 1k tokens）"
				},
				"low": {
					"label": "低",
					"description": "轻量推理（约 2k tokens）"
				},
				"medium": {
					"label": "中",
					"description": "适中推理（约 8k tokens）"
				},
				"high": {
					"label": "高",
					"description": "深度推理（约 16k tokens）"
				},
				"xhigh": {
					"label": "极高",
					"description": "扩展推理（约 32k tokens）"
				},
				"max": {
					"label": "最高",
					"description": "模型支持的最大推理强度"
				}
			}
		},
		"task.prewalk": {
			"group": "子代理",
			"label": "通用任务预走",
			"description": "为内置通用 `task` 子代理启用 prewalk：它以解析后的模型启动，规划并开始实现，然后在第一次编辑/写入时移交给 'smol' 角色。按代理覆盖（task.agentPrewalk，从 /agents 中心配置）和用户代理的 `prewalk` frontmatter 不受此开关影响。"
		},
		"task.showResolvedModelBadge": {
			"group": "显示",
			"label": "显示已解析模型徽标",
			"description": "在任务组件状态栏中显示每个子代理实际使用的模型 ID"
		},
		"skills.registryUrl": {
			"group": "技能",
			"label": "技能注册表",
			"description": "`omp skill` 用于安装、搜索和发布技能的 Skillshare 注册表（https://host[:port]）"
		},
		"skills.enableSkillCommands": {
			"group": "命令与技能",
			"label": "技能命令",
			"description": "将技能注册为 /skill:name 命令"
		},
		"commands.enableClaudeProject": {
			"group": "命令与技能",
			"label": "Claude 项目命令",
			"description": "从 .claude/commands/ 加载命令"
		},
		"commands.enableOpencodeProject": {
			"group": "命令与技能",
			"label": "OpenCode 项目命令",
			"description": "从 .opencode/commands/ 加载命令"
		},
		"extensionHandlers.toolCallTimeoutMs": {
			"group": "扩展",
			"label": "工具调用处理器超时（毫秒）",
			"description": "扩展 tool_call 处理器的正有限活跃工作超时；无效值使用 30000ms，等待 OMP 拥有的对话框的时间不计入"
		},
		"extensionHandlers.modeControl": {
			"group": "扩展",
			"label": "扩展模式控制",
			"description": "允许扩展通过 ctx.sessionModes.set() 进入和退出 plan、vibe、goal 和 loop 模式；读取模式状态始终可用"
		},
		"extensionRenderers.assistantText": {
			"group": "扩展",
			"label": "扩展回复渲染器",
			"description": "允许扩展改变助手回复的绘制方式、就地重绘回复并接收其自身链接上的点击；会话、导出和模型上下文保留回复的原始内容"
		},
		"extensionRenderers.transcriptPresenters": {
			"group": "扩展",
			"label": "扩展会话记录呈现器",
			"description": "允许扩展完整绘制会话记录块（如工具调用）、绘制为单行紧凑形式或隐藏；会话、导出和模型上下文保持不变"
		},
		"auth.unpausedProviders": {
			"group": "服务",
			"label": "取消暂停的提供商",
			"description": "重新开启我们已暂停的提供商：登录、令牌刷新和已存凭据再次可用。每次暂停都会说明你接受哪些账户风险。项目设置无法设置此项"
		},
		"modelRoleStorage": {
			"group": "提示词",
			"label": "模型角色存储",
			"description": "模型选择器角色分配的保存位置",
			"options": {
				"global": {
					"label": "全局",
					"description": "在活动配置文件配置中保存角色模型（当前行为）"
				},
				"project": {
					"label": "按项目",
					"description": "在 .omp/config.yml 中保存项目角色模型；缺失的项目角色使用全局默认值"
				}
			}
		},
		"workspace.additionalDirectories": {
			"group": "通用",
			"label": "附加工作区目录",
			"description": "作为附加根添加到每个会话的额外工作区目录（多根工作区）。通过 /add-dir 和 /remove-dir 实时管理。路径相对于 cwd 解析；建议使用绝对路径。代理会被告知这些根存在，并可读取/grep/glob 它们。"
		},
		"contextFiles.extra": {
			"group": "通用",
			"label": "额外上下文文件",
			"description": "在 AGENTS.md 旁加载的额外指令文件名。使用名称的 JSON 列表而非路径，例如 [\"AGENTS.local.md\"]；[] 禁用额外文件。开始新会话以加载它们。"
		},
		"contextPromotion.enabled": {
			"group": "通用",
			"label": "自动提升上下文",
			"description": "上下文溢出时提升到模型的 contextPromotionTarget，而不是压缩。重试回退开关由“重试模型回退”控制"
		},
		"extendedContext": {
			"group": "通用",
			"label": "扩展上下文",
			"description": "在支持的地方使用更大的上下文窗口；可能产生溢价计费。关闭时保持默认或标准定价窗口"
		},
		"compaction.enabled": {
			"group": "上下文压缩",
			"label": "自动压缩",
			"description": "上下文变得过大时自动压缩"
		},
		"compaction.experimentalContextManagement": {
			"group": "上下文压缩",
			"label": "基于笔记的上下文窗口（实验性）",
			"description": "跨上下文窗口保留持久笔记和可搜索的原始历史。"
		},
		"compaction.midTurnEnabled": {
			"group": "上下文压缩",
			"label": "回合中压缩",
			"description": "在下一服务商请求之前的回合中工具循环安全边界检查阈值；子代理始终检查，因为它们的整个任务就是一个回合"
		},
		"compaction.methodOrder": {
			"group": "上下文压缩",
			"label": "压缩方法顺序",
			"description": "自动上下文维护的首选回退顺序；不可用或失败的方法会推进到下一个选择",
			"options": {
				"remote": {
					"label": "服务器压缩",
					"description": "在活动路由支持时使用提供商原生服务器压缩（OpenAI Responses compact、Anthropic compaction beta，包括在 Bedrock 上）"
				},
				"snapcompact": {
					"label": "Snapcompact",
					"description": "将历史归档到活动视觉模型可读回的密集位图图像上；无 LLM 调用"
				},
				"handoff": {
					"label": "交接",
					"description": "生成交接文档并从该文档继续，作为压缩摘要"
				},
				"soft": {
					"label": "软压缩",
					"description": "使用压缩模型就地总结，而不使用服务器压缩"
				},
				"shake": {
					"label": "抖落",
					"description": "就地丢弃可恢复的重内容，无需 LLM 调用"
				}
			}
		},
		"compaction.thresholdPercent": {
			"group": "上下文压缩",
			"label": "压缩阈值",
			"description": "上下文维护的百分比阈值；设为默认则沿用旧版按预留量计算的行为",
			"options": {
				"10": {
					"label": "10%",
					"description": "极早维护"
				},
				"20": {
					"label": "20%",
					"description": "很早维护"
				},
				"30": {
					"label": "30%",
					"description": "较早维护"
				},
				"40": {
					"label": "40%",
					"description": "偏早维护"
				},
				"50": {
					"label": "50%",
					"description": "中点"
				},
				"60": {
					"label": "60%",
					"description": "中等上下文占用"
				},
				"70": {
					"label": "70%",
					"description": "均衡"
				},
				"75": {
					"label": "75%",
					"description": "略偏激进"
				},
				"80": {
					"label": "80%",
					"description": "常用阈值"
				},
				"85": {
					"label": "85%",
					"description": "激进的上下文占用"
				},
				"90": {
					"label": "90%",
					"description": "非常激进"
				},
				"95": {
					"label": "95%",
					"description": "接近上下文上限"
				},
				"default": {
					"label": "默认",
					"description": "窗口减去预留量，最多 690K tokens"
				}
			}
		},
		"compaction.thresholdTokens": {
			"group": "上下文压缩",
			"label": "压缩 Token 上限",
			"description": "上下文维护的固定 token 上限；设置后覆盖百分比阈值",
			"options": {
				"25000": {
					"label": "25K tokens",
					"description": "200K 窗口的 1/8"
				},
				"50000": {
					"label": "50K tokens",
					"description": "200K 窗口的 1/4"
				},
				"100000": {
					"label": "100K tokens",
					"description": "200K 窗口的 1/2"
				},
				"150000": {
					"label": "150K tokens",
					"description": "200K 窗口的 3/4"
				},
				"200000": {
					"label": "200K tokens",
					"description": "完整的标准上下文窗口"
				},
				"300000": {
					"label": "300K tokens",
					"description": "大上下文窗口"
				},
				"500000": {
					"label": "500K tokens",
					"description": "超大上下文窗口"
				},
				"default": {
					"label": "默认",
					"description": "使用基于百分比的阈值"
				}
			}
		},
		"compaction.handoffSaveToDisk": {
			"group": "上下文压缩",
			"label": "保存交接文档",
			"description": "将生成的交接文档保存为 markdown 文件，供自动交接流程使用"
		},
		"compaction.handoffTimeoutSeconds": {
			"group": "上下文压缩",
			"label": "交接超时",
			"description": "交接文档生成允许的秒数，超时则失败并让自动压缩尝试下一种方式；0 表示不限制",
			"options": {
				"0": {
					"label": "关闭",
					"description": "无时间限制"
				},
				"300": {
					"label": "5 分钟"
				},
				"600": {
					"label": "10 分钟"
				},
				"1800": {
					"label": "30 分钟"
				}
			}
		},
		"compaction.remoteStreamingV2Enabled": {
			"group": "上下文压缩",
			"label": "远程压缩 V2",
			"description": "对兼容的远程压缩模型使用 Responses 流式压缩"
		},
		"compaction.asyncEnabled": {
			"group": "上下文压缩",
			"label": "异步压缩",
			"description": "当上下文接近压缩阈值时在后台预先总结，越过阈值后直接拼接已就绪的结果"
		},
		"compaction.idleEnabled": {
			"group": "上下文压缩",
			"label": "空闲压缩",
			"description": "空闲时若 token 数超过阈值则压缩上下文"
		},
		"compaction.idleThresholdTokens": {
			"group": "上下文压缩",
			"label": "空闲压缩阈值",
			"description": "超过该 token 数时触发空闲压缩",
			"options": {
				"100000": {
					"label": "100K tokens"
				},
				"200000": {
					"label": "200K tokens"
				},
				"300000": {
					"label": "300K tokens"
				},
				"400000": {
					"label": "400K tokens"
				},
				"500000": {
					"label": "500K tokens"
				},
				"600000": {
					"label": "600K tokens"
				},
				"700000": {
					"label": "700K tokens"
				},
				"800000": {
					"label": "800K tokens"
				},
				"900000": {
					"label": "900K tokens"
				}
			}
		},
		"compaction.idleTimeoutSeconds": {
			"group": "上下文压缩",
			"label": "空闲压缩延迟",
			"description": "空闲后等待多少秒再压缩；如果提示词缓存为 1 小时，则改为在缓存即将过期前压缩",
			"options": {
				"60": {
					"label": "1 分钟"
				},
				"120": {
					"label": "2 分钟"
				},
				"300": {
					"label": "5 分钟"
				},
				"600": {
					"label": "10 分钟"
				},
				"1800": {
					"label": "30 分钟"
				},
				"3600": {
					"label": "1 小时"
				}
			}
		},
		"compaction.supersedeReads": {
			"group": "上下文压缩",
			"label": "替换过期读取",
			"description": "再次读取同一文件时裁剪较早的读取结果（缓存感知，每轮运行）"
		},
		"compaction.dropUseless": {
			"group": "上下文压缩",
			"label": "省略无实质结果",
			"description": "对标记为上下文中无用的工具结果（无匹配、等待超时）在消费后予以裁剪（缓存感知）"
		},
		"snapcompact.systemPrompt": {
			"group": "实验性",
			"label": "Snapcompact 系统提示词",
			"description": "实验性功能：将选定的系统提示词文本渲染为紧凑 PNG 图像并附加到首条用户消息（仅视觉模型）。可节省 token，但图像化文本会失去提示词缓存。",
			"options": {
				"none": {
					"label": "无",
					"description": "系统提示词保持文本形式。"
				},
				"agents-md": {
					"label": "AGENTS.md",
					"description": "仅当能节省 token 时，将已加载的上下文文件指令转为图像。"
				},
				"all": {
					"label": "全部",
					"description": "仅当能节省 token 时，将完整系统提示词转为图像。"
				}
			}
		},
		"snapcompact.toolResults": {
			"group": "实验性",
			"label": "Snapcompact 工具结果",
			"description": "实验性功能：将较大的工具结果（包括最新一条）渲染为紧凑 PNG 图像而非文本（仅视觉模型）。可为累积的搜索与命令输出节省 token；读取结果仍保持文本，除非已知该模型能严格按照图像进行编辑。"
		},
		"tools.format": {
			"group": "实验性",
			"label": "工具调用模式",
			"description": "控制向模型暴露工具的方式。自动模式使用提供商原生工具调用，除非所选模型被标记为不支持，此时回退到 GLM 自有方言。原生模式强制使用提供商原生工具；其他值强制使用指定的自有方言。",
			"options": {
				"auto": {
					"label": "自动",
					"description": "除非已知模型不支持，否则使用原生工具调用。"
				},
				"native": {
					"label": "原生",
					"description": "使用提供商原生工具调用。"
				},
				"glm": {
					"label": "GLM",
					"description": "使用 GLM 风格的带内工具调用。"
				},
				"hermes": {
					"label": "Hermes",
					"description": "使用 Hermes 风格的带内工具调用。"
				},
				"kimi": {
					"label": "Kimi",
					"description": "使用 Kimi 风格的带内工具调用。"
				},
				"xml": {
					"label": "XML",
					"description": "使用通用 XML 带内工具调用。"
				},
				"anthropic": {
					"label": "Anthropic",
					"description": "使用 Anthropic 风格的带内工具调用。"
				},
				"deepseek": {
					"label": "DeepSeek",
					"description": "使用 DeepSeek 风格的带内工具调用。"
				},
				"harmony": {
					"label": "Harmony",
					"description": "使用 Harmony 风格的带内工具调用。"
				},
				"qwen3": {
					"label": "Qwen3",
					"description": "使用 Qwen3 自有方言。"
				},
				"gemini": {
					"label": "Gemini",
					"description": "使用 Gemini 自有方言。"
				},
				"gemma": {
					"label": "Gemma",
					"description": "使用 Gemma 自有方言。"
				},
				"minimax": {
					"label": "MiniMax",
					"description": "使用 MiniMax 自有方言。"
				}
			}
		},
		"snapcompact.shape": {
			"group": "实验性",
			"label": "Snapcompact 帧布局",
			"description": "用于压缩归档与内联图像的网格布局。Auto 会选择针对当前模型调优的布局。生成图像需要安装一种覆盖全部文本的字体。",
			"options": {
				"auto": {
					"label": "自动",
					"description": "选择针对当前模型调优的形状，不可用时回退到其提供商系列。"
				},
				"8x8r-bw": {
					"label": "8x8 重复，黑色",
					"description": "黑色墨水的方形单元格；每行重复叠加在浅色高亮带上。"
				},
				"8x8r-sent": {
					"label": "8x8 重复，句间着色",
					"description": "重复网格，墨水在句子边界处循环六种色相。"
				},
				"8x8u-bw": {
					"label": "8x8，黑色",
					"description": "方形单元格，单次打印行，黑色墨水。"
				},
				"8x8u-sent": {
					"label": "8x8，句间着色",
					"description": "方形单元格，句间色相墨水。"
				},
				"6x6u-bw": {
					"label": "6x6 密集，黑色",
					"description": "密集的 6x6 单元格每帧可容纳更多字符，黑色墨水。"
				},
				"6x6u-sent": {
					"label": "6x6 密集，句间着色",
					"description": "最密集的单元格，句间色相墨水。"
				},
				"5x8-bw": {
					"label": "5x8 旧版，黑色",
					"description": "2576px 帧上的原始 5x8 网格，黑色墨水。"
				},
				"5x8-sent": {
					"label": "5x8 旧版，句间着色",
					"description": "原始的 snapcompact 形状（形状表之前的会话渲染此形状）。"
				},
				"6x12-dim": {
					"label": "6x12，虚化停用词",
					"description": "6x12 单元格，黑色墨水，功能词以灰色虚化。"
				},
				"8x13-bw": {
					"label": "8x13，黑色",
					"description": "8x13 单元格，黑色墨水。"
				},
				"8on16-bw": {
					"label": "8x16，黑色",
					"description": "8x16 单元格，增加行距，黑色墨水。"
				},
				"8on22-bw": {
					"label": "8x22 增加行距，黑色",
					"description": "8x22 单元格，增加行距以免行间拥挤。OpenAI/Google 的默认值。"
				},
				"11on16-bw": {
					"label": "11x16 增加字距，黑色",
					"description": "11x16 单元格，字符间增加间距。Anthropic 的默认值。"
				},
				"cjk16-bw": {
					"label": "CJK 16x22，黑色",
					"description": "16px 宽单元格，增加行距。每个宽字符占用一个单元格。"
				},
				"doc-8on16-bw": {
					"label": "文档 8on16，黑色",
					"description": "两列自动换行的 8x16 单元格，黑色墨水。"
				},
				"doc-8on16-sent": {
					"label": "文档 8on16，句间着色",
					"description": "双列文档布局，句间色相墨水。"
				},
				"doc-8on16-sent-dim": {
					"label": "文档 8on16，句间着色 + 虚化停用词",
					"description": "双列文档布局，句间色相墨水，功能词以灰色虚化。"
				}
			}
		},
		"branchSummary.enabled": {
			"group": "通用",
			"label": "分支摘要",
			"description": "离开分支时提示进行总结"
		},
		"autolearn.enabled": {
			"group": "自动学习",
			"label": "自动学习（实验性）",
			"description": "代理停止后，提示其将经验教训写入记忆，并创建/增强隔离的托管技能"
		},
		"autolearn.autoContinue": {
			"group": "自动学习",
			"label": "停止时自动捕获",
			"description": "开启时，停止时自动执行一轮私有捕获（会额外消耗 token）。关闭时仅保留常驻的自动学习指引。"
		},
		"bash.enabled": {
			"group": "Bash",
			"label": "Bash",
			"description": "启用 bash 工具以执行 shell 命令"
		},
		"bash.allowCompoundCommands": {
			"group": "Bash",
			"label": "允许复合命令",
			"description": "按命令逐个评估字面量 && 链；无法匹配的命令使用常规 bash 审批策略与模式"
		},
		"bash.autoBackground.enabled": {
			"group": "Bash",
			"label": "Bash 自动后台",
			"description": "自动将长时间运行的 bash 命令转入后台，稍后交付结果"
		},
		"bash.reapBackground": {
			"group": "Bash",
			"label": "回收后台进程",
			"description": "当代理停止时提醒其 bash 调用仍在运行的进程（`cmd &`、`nohup`），并在会话结束时终止 `&` 启动的进程（除非已注册为服务）；在非交互运行（print、RPC、ACP）中关闭"
		},
		"bash.gitGuard": {
			"group": "Bash",
			"label": "Git 防护",
			"description": "拒绝会在仓库主检出中丢弃或移动共享工作的 git 命令：stash、reset --hard 或重置到其他提交、rebase/merge/pull/cherry-pick/revert（继续或中止进行中的操作除外）、commit --amend、非试运行的 clean，以及合并或变基冲突之外的 checkout/switch/restore。在非裸链接工作区中则允许执行，但会先保存被 reset/checkout/switch/restore 丢弃的未提交改动"
		},
		"bash.patterns": {
			"group": "Bash",
			"label": "Bash 审批规则",
			"description": "按顺序执行的 bash 命令审批规则。每项包含 match 与 approval 字段；仅支持 \"*\" 通配符。"
		},
		"bash.allowedEnvVars": {
			"group": "Bash",
			"label": "Bash 允许的环境变量",
			"description": "在匹配 bash.patterns 允许规则时，可作为开头 KEY=VALUE 前缀的确切环境变量名（不支持通配符）。任何值都会被接受，因此只应列出无害的构建/测试变量；会改变执行的变量（PATH、LD_PRELOAD、BASH_ENV、*_RUNNER、*_WRAPPER）会允许任意命令执行。"
		},
		"bashInterceptor.enabled": {
			"group": "Bash",
			"label": "Bash 拦截器",
			"description": "拦截已有专用工具的 shell 命令"
		},
		"bash.direnv": {
			"group": "Bash",
			"label": "direnv 自动加载",
			"description": "使用内嵌的 direnv 加载项目环境变量，遵循 direnv 的允许与拒绝规则"
		},
		"bash.direnvLoadTimeoutMs": {
			"group": "Bash",
			"label": "direnv 加载超时（毫秒）",
			"description": "评估 .envrc 的最长等待时间（冷启动的 devenv shell 可能较慢）；超时后会话将不带其导出的变量运行"
		},
		"shellMinimizer.enabled": {
			"group": "Bash",
			"label": "Shell 输出精简",
			"description": "在将冗长的 shell 输出（git、npm、cargo 等）返回给代理前进行压缩"
		},
		"shellMinimizer.sourceOutlineLevel": {
			"group": "Bash",
			"label": "Shell 精简源码大纲",
			"description": "对源文件执行 cat/read 时的源码大纲模式：default 或 aggressive"
		},
		"edit.mode": {
			"group": "编辑",
			"label": "编辑模式",
			"description": "选择编辑工具的变体（replace、patch、hashline 或 apply_patch）；magic 接受由快速模型写出的描述性变更；none 移除编辑工具并保留 bash 启用"
		},
		"edit.magic.model": {
			"group": "编辑",
			"label": "Magic 编辑模型",
			"description": "用于应用 magic 模式变更的模型选择器或角色别名（@slow），留空则使用 smol 角色"
		},
		"edit.fuzzyMatch": {
			"group": "编辑",
			"label": "模糊匹配",
			"description": "接受空白差异的高置信度模糊匹配"
		},
		"edit.fuzzyThreshold": {
			"group": "编辑",
			"label": "模糊匹配阈值",
			"description": "接受模糊匹配的相似度阈值（0-1）",
			"options": {
				"0.85": {
					"label": "0.85",
					"description": "宽松"
				},
				"0.90": {
					"label": "0.90",
					"description": "适中"
				},
				"0.95": {
					"label": "0.95",
					"description": "默认"
				},
				"0.98": {
					"label": "0.98",
					"description": "严格"
				}
			}
		},
		"edit.streamingAbort": {
			"group": "编辑",
			"label": "预览失败时中止",
			"description": "当补丁预览失败时中止流式编辑工具调用"
		},
		"edit.recoverInlineEdits": {
			"group": "编辑",
			"label": "恢复内联编辑载荷",
			"description": "将模型以纯文本形式输出的编辑载荷转换为编辑工具调用并执行"
		},
		"edit.blockAutoGenerated": {
			"group": "编辑",
			"label": "阻止自动生成文件",
			"description": "禁止编辑看起来由工具自动生成的文件（protoc、sqlc、swagger 等）"
		},
		"edit.enforceSeenLines": {
			"group": "编辑",
			"label": "强制已见行保护",
			"description": "拒绝锚定在先前的读取/搜索从未完整显示过的行上的编辑"
		},
		"edit.blackbox.enabled": {
			"group": "编辑",
			"label": "记录解析回归",
			"description": "当编辑导致 AST 解析失败时，追加完整的修改前后源码"
		},
		"edit.autoRepair.enabled": {
			"group": "编辑",
			"label": "自动修复解析回归",
			"description": "当编辑破坏文件的 AST 解析时，请求 smol 模型修复损坏区域（通过重新解析验证；失败则回退为警告）"
		},
		"eval.py": {
			"group": "Eval 与运行时",
			"label": "Python Eval 后端",
			"description": "允许 eval 工具将 Python 单元分发到 IPython 内核"
		},
		"eval.js": {
			"group": "Eval 与运行时",
			"label": "JavaScript Eval 后端",
			"description": "允许 eval 工具将 JavaScript 单元分发到进程内运行时"
		},
		"eval.autoProvision": {
			"group": "Eval 与运行时",
			"label": "Eval 环境自动配置",
			"description": "首次安装时自动创建托管的 JavaScript eval 包环境"
		},
		"eval.tools.enabled": {
			"group": "Eval 与运行时",
			"label": "Eval 定义的工具",
			"description": "允许 eval 单元定义工具（Python 中 @tool，JS 中 tool(fn)），供 task、agent() 和 workpool() 子代理调用"
		},
		"eval.workpool.freshAgents": {
			"group": "Eval 与运行时",
			"label": "Workpool 全新代理",
			"description": "为每个 workpool 条目生成新的子代理，而不是复用工作代理或批量处理排队条目"
		},
		"eval.autoBackground.enabled": {
			"group": "Eval 与运行时",
			"label": "Eval 自动后台",
			"description": "自动将长时间运行的 eval 单元转入后台，稍后交付结果"
		},
		"python.kernelMode": {
			"group": "Eval 与运行时",
			"label": "Python 内核模式",
			"description": "在多次 eval 调用之间保持 IPython 内核存活，或每次重新启动"
		},
		"python.interpreter": {
			"group": "Eval 与运行时",
			"label": "Python 解释器",
			"description": "可选，指定确切的 Python 可执行文件路径。设置后将跳过自动 Python 运行时发现。"
		},
		"lsp.enabled": {
			"group": "LSP",
			"label": "LSP",
			"description": "语言服务器集成：lsp 工具、写入/编辑时的诊断，以及写入时格式化（--no-lsp 可在本次运行中禁用）"
		},
		"lsp.lazy": {
			"group": "LSP",
			"label": "LSP 延迟启动",
			"description": "在首次使用时（lsp 工具或编辑匹配的文件类型）启动语言服务器，而不是在会话启动时启动"
		},
		"lsp.shared": {
			"group": "LSP",
			"label": "共享语言服务器",
			"description": "通过按项目划分的守护进程代理启动语言服务器。每个连接获得自己的服务器。当项目中还有其他 omp 实例运行时，已释放的服务器会保持热状态，下一个连接会复用它而不是冷启动（不可用时回退到私有服务器）"
		},
		"lsp.formatOnWrite": {
			"group": "LSP",
			"label": "写入时格式化",
			"description": "写入代码文件后自动使用 LSP 格式化"
		},
		"lsp.diagnosticsOnWrite": {
			"group": "LSP",
			"label": "写入时诊断",
			"description": "写入代码文件后返回 LSP 诊断"
		},
		"lsp.diagnosticsOnEdit": {
			"group": "LSP",
			"label": "编辑时诊断",
			"description": "编辑代码文件后返回 LSP 诊断"
		},
		"lsp.diagnosticsDeduplicate": {
			"group": "LSP",
			"label": "诊断去重",
			"description": "抑制该文件已显示过的编辑后 LSP 诊断，只呈现新增或变更的诊断"
		},
		"lsp.requestTimeout": {
			"group": "LSP",
			"label": "请求超时",
			"description": "智能体未设置超时时，等待语言服务器返回诊断、悬停及其他应答的秒数；编辑后延迟到达的诊断至少等待这么久。冷启动较慢的服务器可调高此值。lsp 工具的 timeout 参数仍可在单次调用中提高或降低该值",
			"options": {
				"10": {
					"label": "10 秒",
					"description": "默认"
				},
				"20": {
					"label": "20 秒"
				},
				"30": {
					"label": "30 秒"
				},
				"60": {
					"label": "1 分钟"
				},
				"120": {
					"label": "2 分钟"
				},
				"300": {
					"label": "5 分钟"
				}
			}
		},
		"tools.artifactSpillThreshold": {
			"group": "输出限制",
			"label": "产物溢出阈值 (KB)",
			"description": "超过此大小的工具输出会另存为产物，末尾内容仍保留在行内",
			"options": {
				"1": {
					"label": "1 KB",
					"description": "约 250 个 token"
				},
				"5": {
					"label": "5 KB",
					"description": "约 1.25K 个 token"
				},
				"10": {
					"label": "10 KB",
					"description": "约 2.5K 个 token"
				},
				"20": {
					"label": "20 KB",
					"description": "约 5K 个 token"
				},
				"30": {
					"label": "30 KB",
					"description": "约 7.5K 个 token"
				},
				"50": {
					"label": "50 KB",
					"description": "默认；约 12.5K 个 token"
				},
				"75": {
					"label": "75 KB",
					"description": "约 19K 个 token"
				},
				"100": {
					"label": "100 KB",
					"description": "约 25K 个 token"
				},
				"200": {
					"label": "200 KB",
					"description": "约 50K 个 token"
				},
				"500": {
					"label": "500 KB",
					"description": "约 125K 个 token"
				},
				"1000": {
					"label": "1 MB",
					"description": "约 250K 个 token"
				},
				"2.5": {
					"label": "2.5 KB",
					"description": "约 625 个 token"
				}
			}
		},
		"tools.artifactTailBytes": {
			"group": "输出限制",
			"label": "产物末尾大小 (KB)",
			"description": "输出溢出到产物时保留在行内的末尾内容大小",
			"options": {
				"1": {
					"label": "1 KB",
					"description": "约 250 个 token"
				},
				"5": {
					"label": "5 KB",
					"description": "约 1.25K 个 token"
				},
				"10": {
					"label": "10 KB",
					"description": "约 2.5K 个 token"
				},
				"20": {
					"label": "20 KB",
					"description": "默认；约 5K 个 token"
				},
				"50": {
					"label": "50 KB",
					"description": "约 12.5K 个 token"
				},
				"100": {
					"label": "100 KB",
					"description": "约 25K 个 token"
				},
				"200": {
					"label": "200 KB",
					"description": "约 50K 个 token"
				},
				"2.5": {
					"label": "2.5 KB",
					"description": "约 625 个 token"
				}
			}
		},
		"tools.artifactHeadBytes": {
			"group": "输出限制",
			"label": "产物开头大小 (KB)",
			"description": "输出溢出到产物时，与末尾内容一起保留在行内的开头内容大小（省略中间部分）。设为 0 即禁用，仅保留末尾。",
			"options": {
				"0": {
					"label": "0 KB",
					"description": "已禁用；仅截断末尾"
				},
				"1": {
					"label": "1 KB",
					"description": "约 250 个 token"
				},
				"5": {
					"label": "5 KB",
					"description": "约 1.25K 个 token"
				},
				"10": {
					"label": "10 KB",
					"description": "约 2.5K 个 token"
				},
				"20": {
					"label": "20 KB",
					"description": "默认；约 5K 个 token"
				},
				"50": {
					"label": "50 KB",
					"description": "约 12.5K 个 token"
				},
				"100": {
					"label": "100 KB",
					"description": "约 25K 个 token"
				},
				"200": {
					"label": "200 KB",
					"description": "约 50K 个 token"
				},
				"2.5": {
					"label": "2.5 KB",
					"description": "约 625 个 token"
				}
			}
		},
		"tools.outputMaxColumns": {
			"group": "输出限制",
			"label": "输出列上限",
			"description": "流式工具输出（bash、python、js eval）与 `read` 的每行字节上限。超过该宽度的行会以省略号截断，并丢弃其余字节直到下一个换行符。设为 0 即禁用。",
			"options": {
				"0": {
					"label": "关闭",
					"description": "不限制每行长度"
				},
				"256": {
					"label": "256",
					"description": "严格"
				},
				"512": {
					"label": "512"
				},
				"768": {
					"label": "768",
					"description": "默认"
				},
				"1024": {
					"label": "1024"
				},
				"2048": {
					"label": "2048"
				},
				"4096": {
					"label": "4096",
					"description": "宽松"
				}
			}
		},
		"tools.artifactTailLines": {
			"group": "输出限制",
			"label": "产物末尾行数",
			"description": "输出溢出到产物时保留在行内的末尾内容最大行数",
			"options": {
				"50": {
					"label": "50 行",
					"description": "约 250 个 token"
				},
				"100": {
					"label": "100 行",
					"description": "约 500 个 token"
				},
				"250": {
					"label": "250 行",
					"description": "约 1.25K 个 token"
				},
				"500": {
					"label": "500 行",
					"description": "默认；约 2.5K 个 token"
				},
				"1000": {
					"label": "1000 行",
					"description": "约 5K 个 token"
				},
				"2000": {
					"label": "2000 行",
					"description": "约 10K 个 token"
				},
				"5000": {
					"label": "5000 行",
					"description": "约 25K 个 token"
				}
			}
		},
		"tools.artifactMaxBytes": {
			"group": "输出限制",
			"label": "产物文件上限 (MB)",
			"description": "为流式工具输出（bash、python、js eval）保存的产物文件大小上限。更大的输出会保留开头（最多 3 MB）与最新的剩余部分，并在两者之间插入截断提示。0 = 不限制。",
			"options": {
				"0": {
					"label": "不限制",
					"description": "保存完整输出"
				},
				"4": {
					"label": "4 MB"
				},
				"16": {
					"label": "16 MB",
					"description": "默认"
				},
				"64": {
					"label": "64 MB"
				},
				"256": {
					"label": "256 MB"
				},
				"1024": {
					"label": "1 GB"
				}
			}
		},
		"readLineNumbers": {
			"group": "读取",
			"label": "行号",
			"description": "默认在 read 工具输出前添加行号"
		},
		"read.defaultLimit": {
			"group": "读取",
			"label": "默认读取行数",
			"description": "智能体调用 read 且未指定限制时默认返回的行数",
			"options": {
				"200": {
					"label": "200 行"
				},
				"300": {
					"label": "300 行"
				},
				"500": {
					"label": "500 行"
				},
				"1000": {
					"label": "1000 行"
				},
				"5000": {
					"label": "5000 行"
				}
			}
		},
		"read.renderMarkdown": {
			"group": "读取",
			"label": "Markdown 预览",
			"description": "将 Markdown 的读取结果渲染为格式化的终端 Markdown 预览，而非原始源文本"
		},
		"read.summarize.enabled": {
			"group": "读取摘要",
			"label": "读取摘要",
			"description": "调用 read 未指定显式选择器时返回结构化代码摘要"
		},
		"read.summarize.prose": {
			"group": "读取摘要",
			"label": "正文摘要",
			"description": "对 Markdown 与纯文本的读取返回结构化摘要"
		},
		"read.summarize.minBodyLines": {
			"group": "读取摘要",
			"label": "读取摘要正文行数",
			"description": "多行正文或字面量达到该长度时，读取摘要才会将其折叠"
		},
		"read.summarize.minCommentLines": {
			"group": "读取摘要",
			"label": "读取摘要注释行数",
			"description": "多行块注释达到该长度时，读取摘要才会将其折叠"
		},
		"read.summarize.minTotalLines": {
			"group": "读取摘要",
			"label": "读取摘要最小文件行数",
			"description": "总行数少于该值的文件会原样读取，而不做结构化摘要"
		},
		"read.summarize.unfoldUntil": {
			"group": "读取摘要",
			"label": "读取摘要展开目标",
			"description": "按 BFS 展开可省略区间，直到摘要至少显示这么多行。0 表示仅保留最外层省略"
		},
		"read.summarize.unfoldLimit": {
			"group": "读取摘要",
			"label": "读取摘要展开上限",
			"description": "BFS 展开过程中摘要大小的硬上限。若某次展开的可见行会超出该上限，则跳过该展开（该区间保持折叠），并继续展开剩余区间"
		},
		"read.toolResultPreview": {
			"group": "读取",
			"label": "行内读取预览",
			"description": "在会话记录中行内渲染 read 工具结果，而非显示为摘要行"
		},
		"tools.approval": {
			"group": "审批",
			"label": "工具审批策略",
			"description": "按工具设置的审批策略。设为 'allow' 自动批准，'prompt' 需要确认，'deny' 则阻止。所有审批模式下都会遵循这些覆盖设置。"
		},
		"tools.approvalMode": {
			"group": "审批",
			"label": "工具审批",
			"description": "工具调用的默认审批行为。'Always ask' 仅自动批准只读工具。'Ask and remember' 还会在读取文件前询问，并可记住某个文件或文件夹。'Write' 自动批准只读与工作区写入类工具。'Yolo' 自动批准所有层级；用户策略仍可能要求确认或阻止。",
			"options": {
				"always-ask": {
					"label": "总是询问",
					"description": "自动批准只读工具；写入与执行类工具需要确认。"
				},
				"always-ask-cached": {
					"label": "询问并记住",
					"description": "读取或写入文件前询问，答案可为本会话或所有会话记住该文件或其文件夹；执行类工具需要确认。"
				},
				"write": {
					"label": "写入",
					"description": "自动批准只读与写入类工具；执行类工具（如 bash、eval、browser、task）需要确认。"
				},
				"yolo": {
					"label": "Yolo",
					"description": "自动批准读取、写入与执行类工具。用户策略仍可要求确认或阻止调用。"
				}
			}
		},
		"tools.restrictedFolders": {
			"group": "审批",
			"label": "受限文件夹",
			"description": "无论审批模式或已记住的授权如何，每次读取、写入、编辑、搜索或命令都需要显式批准的文件夹。该文件夹及其下所有内容均受限；命令按其运行所在目录进行匹配。路径的 JSON 列表，例如 [\"~/secrets\"]。"
		},
		"todo.enabled": {
			"group": "可用工具",
			"label": "待办",
			"description": "启用 todo 工具以跟踪任务"
		},
		"todo.reminders": {
			"group": "待办",
			"label": "待办提醒",
			"description": "提醒智能体在停止前完成待办"
		},
		"todo.remindersMax": {
			"group": "待办",
			"label": "待办提醒上限",
			"description": "放弃前的最大待办提醒次数",
			"options": {
				"1": {
					"label": "1 次提醒"
				},
				"2": {
					"label": "2 次提醒"
				},
				"3": {
					"label": "3 次提醒"
				},
				"5": {
					"label": "5 次提醒"
				}
			}
		},
		"todo.midRunNudges": {
			"group": "待办",
			"label": "运行中待办提醒",
			"description": "长回合持续改动时，每隔多久提醒其更新待办列表",
			"options": {
				"off": {
					"label": "关闭",
					"description": "运行中从不提醒"
				},
				"capped": {
					"label": "有上限",
					"description": "在 12 次编辑或命令后提醒，最多两次，直到待办列表发生变化或你发送消息"
				},
				"backoff": {
					"label": "退避",
					"description": "以倍增间隔持续提醒：12、24、48、96 次编辑或命令后，此后每 192 次"
				}
			}
		},
		"todo.eager": {
			"group": "待办",
			"label": "自动创建待办",
			"description": "首条消息之后推动自动创建待办列表的力度",
			"options": {
				"default": {
					"label": "默认",
					"description": "由模型决定；不自动创建待办列表"
				},
				"preferred": {
					"label": "优先",
					"description": "在首条消息时建议创建待办列表（提示而非强制）"
				},
				"always": {
					"label": "总是",
					"description": "在首条消息时强制创建完整的待办列表"
				}
			}
		},
		"todo.backend": {
			"group": "待办",
			"label": "待办后端",
			"description": "待办列表镜像到的扩展；Native 表示仅保留在会话中"
		},
		"tasks.todoClearDelay": {
			"group": "待办",
			"label": "待办自动清除延迟",
			"description": "已完成或已放弃的待办从待办组件中移除前的延迟",
			"options": {
				"0": {
					"label": "立即"
				},
				"60": {
					"label": "1 分钟",
					"description": "默认"
				},
				"300": {
					"label": "5 分钟"
				},
				"900": {
					"label": "15 分钟"
				},
				"1800": {
					"label": "30 分钟"
				},
				"3600": {
					"label": "1 小时"
				},
				"-1": {
					"label": "从不"
				}
			}
		},
		"glob.enabled": {
			"group": "可用工具",
			"label": "Glob",
			"description": "启用 glob 工具，按通配符查找文件"
		},
		"grep.enabled": {
			"group": "可用工具",
			"label": "Grep",
			"description": "启用 grep 工具以按正则搜索内容"
		},
		"grep.contextBefore": {
			"group": "Grep 与浏览器",
			"label": "Grep 前置上下文",
			"description": "每个 grep 匹配前的上下文行数",
			"options": {
				"0": {
					"label": "0 行"
				},
				"1": {
					"label": "1 行"
				},
				"2": {
					"label": "2 行"
				},
				"3": {
					"label": "3 行"
				},
				"5": {
					"label": "5 行"
				}
			}
		},
		"grep.contextAfter": {
			"group": "Grep 与浏览器",
			"label": "Grep 后置上下文",
			"description": "每个 grep 匹配后的上下文行数",
			"options": {
				"0": {
					"label": "0 行"
				},
				"1": {
					"label": "1 行"
				},
				"2": {
					"label": "2 行"
				},
				"3": {
					"label": "3 行"
				},
				"5": {
					"label": "5 行"
				},
				"10": {
					"label": "10 行"
				}
			}
		},
		"astGrep.enabled": {
			"group": "可用工具",
			"label": "AST Grep",
			"description": "启用 ast_grep 工具以进行结构化 AST 搜索"
		},
		"astEdit.enabled": {
			"group": "可用工具",
			"label": "AST Edit",
			"description": "启用 ast_edit 工具以进行结构化 AST 重写"
		},
		"find.verifyModel": {
			"group": "查找",
			"label": "Find 验证模型",
			"description": "用于 find 段落验证的模型选择器（例如 openrouter/liquid/d1-ultra），先于 judge 角色尝试；文件名与草图排序仍由 judge 角色负责。未设置时：也由 judge 角色验证"
		},
		"find.enabled": {
			"group": "可用工具",
			"label": "Find（语义 grep）",
			"description": "启用 find 工具：以自然语言搜索文件与行范围，由 judge 模型角色判定。首个可用 judge 为原生时自动启用",
			"options": {
				"auto": {
					"label": "自动",
					"description": "当首个可用 judge 为原生时启用"
				},
				"on": {
					"label": "开启",
					"description": "始终启用，无论 judge 角色解析到哪个模型"
				},
				"off": {
					"label": "关闭",
					"description": "禁用 find 工具"
				}
			}
		},
		"act.enabled": {
			"group": "可用工具",
			"label": "Act（由 judge 选择的点击）",
			"description": "启用浏览器使用中的 tab.act/tab.expect 与电脑操作中的 win.act/win.expect：由 judge 模型角色挑出意图所指的元素，或检查屏幕。首个可用 judge 为原生时自动启用",
			"options": {
				"auto": {
					"label": "自动",
					"description": "当首个可用 judge 为原生时启用"
				},
				"on": {
					"label": "开启",
					"description": "始终启用，无论 judge 角色解析到哪个模型"
				},
				"off": {
					"label": "关闭",
					"description": "禁用 act 辅助功能"
				}
			}
		},
		"find.timeoutMs": {
			"group": "查找",
			"label": "Find 超时",
			"description": "单次 find 工具调用的实际耗时上限，单位为毫秒（1000 到 600000）。judge 较慢或串行时可调高；超时后 find 会返回迄今已验证的命中结果",
			"options": {
				"20000": {
					"label": "20 秒"
				},
				"60000": {
					"label": "1 分钟"
				},
				"120000": {
					"label": "2 分钟"
				},
				"300000": {
					"label": "5 分钟"
				},
				"600000": {
					"label": "10 分钟"
				}
			}
		},
		"debug.enabled": {
			"group": "可用工具",
			"label": "调试",
			"description": "启用 debug 工具以进行基于 DAP 的调试"
		},
		"launch.enabled": {
			"group": "可用工具",
			"label": "服务",
			"description": "启用具名 bash 服务与 proc:// 监管，用于共享的长时间运行项目进程"
		},
		"speechgen.enabled": {
			"group": "可用工具",
			"label": "语音生成",
			"description": "启用 tts 工具，用于设备端（Phonon）或 xAI Grok Voice 的语音文件合成"
		},
		"generate_image.enabled": {
			"group": "可用工具",
			"label": "生成图像",
			"description": "启用 generate_image 工具（文生图生成与编辑）。当 tools.commands 开启时以工具命令形式挂载。"
		},
		"computer.enabled": {
			"group": "可用工具",
			"label": "电脑操作",
			"description": "启用可脚本化的宿主机桌面 eval 预置（截图、输入、辅助功能）"
		},
		"ratchet.enabled": {
			"group": "可用工具",
			"label": "Ratchet",
			"description": "启用 ratchet 的 eval/hillclimb 预置；/ratchet 会为当前会话开启"
		},
		"archive.enabled": {
			"group": "可用工具",
			"label": "归档",
			"description": "启用只读的 archive eval 预置：提示词历史、最近项目、过往会话与回顾"
		},
		"commit.enabled": {
			"group": "可用工具",
			"label": "选择性提交",
			"description": "启用 commit eval 预置与 /commit：仅提交该智能体及其子代理写入的行"
		},
		"computer.display": {
			"group": "计算机",
			"label": "电脑显示器",
			"description": "活动窗口所在显示器（active）、所有显示器（all），或原生显示器 id"
		},
		"computer.maxWidth": {
			"group": "计算机",
			"label": "Computer 截图宽度",
			"description": "截图的最大宽度（像素）"
		},
		"computer.maxHeight": {
			"group": "计算机",
			"label": "Computer 截图高度",
			"description": "截图的最大高度（像素）"
		},
		"computer.takeover": {
			"group": "计算机",
			"label": "Computer 接管",
			"description": "窗口输入何时接管真实的指针和键盘（按 Escape 可中止），而不是在后台运行",
			"options": {
				"fallback": {
					"label": "回退",
					"description": "优先后台执行；当某次调用的后台通道不可用时，短暂将目标窗口置前，再交还焦点给你的应用（在 macOS 上即使你仍在输入）。代理也可以在单次调用中请求接管"
				},
				"foreground": {
					"label": "前台",
					"description": "由 omp 而非代理决定：对已位于你面前的窗口、以及后台通道不可用的调用接管输入；其余情况保持后台"
				},
				"always": {
					"label": "总是",
					"description": "由 omp 而非代理决定：对每次窗口和元素输入调用都接管，将该次调用的目标置前，然后交还焦点给你的应用"
				},
				"refuse": {
					"label": "拒绝",
					"description": "从不接管：后台通道不可用的调用会失败，代理自身的接管、置前、激活式打开、桌面输入以及 macOS 菜单（右键菜单、弹出按钮和菜单按钮，打开期间会占用键盘）也同样被拒绝"
				}
			}
		},
		"images.questionTimeoutMs": {
			"group": "执行",
			"label": "图片问答超时",
			"description": "read 的 ?q= 图片问答背后视觉模型调用的单次请求超时，单位毫秒。提供方卡住时会以超时错误快速失败，而不是一直阻塞到手动中止。设为 0 表示禁用超时。",
			"options": {
				"0": {
					"label": "禁用"
				},
				"60000": {
					"label": "1 分钟"
				},
				"120000": {
					"label": "2 分钟"
				},
				"180000": {
					"label": "3 分钟"
				},
				"300000": {
					"label": "5 分钟"
				}
			}
		},
		"images.questionRouting": {
			"group": "执行",
			"label": "图片问答路由",
			"description": "由哪个模型回答 read 的 ?q= 图片问答。Auto 依次尝试视觉角色、默认角色和当前活动模型，然后是任意可用的视觉模型（可能位于其他提供商）。Active 仅使用当前活动模型，若其无法读取图片则失败。",
			"options": {
				"auto": {
					"label": "自动",
					"description": "依次为视觉角色、默认角色、活动模型，然后是任意视觉模型。"
				},
				"active": {
					"label": "仅活动模型",
					"description": "从不将图片发送给其他模型或提供商。"
				}
			}
		},
		"checkpoint.enabled": {
			"group": "可用工具",
			"label": "检查点/回溯",
			"description": "启用检查点与回溯工具，用于上下文检查点"
		},
		"fetch.enabled": {
			"group": "可用工具",
			"label": "读取 URL",
			"description": "允许 read 工具抓取并处理 URL"
		},
		"vault.enabled": {
			"group": "可用工具",
			"label": "Obsidian 仓库",
			"description": "启用 vault:// 内部 URL，通过 Obsidian CLI 读取和编辑 Obsidian vault 内容。禁用时，vault:// 解析会被拒绝，系统提示词中也会省略 vault:// 条目。"
		},
		"github.enabled": {
			"group": "可用工具",
			"label": "GitHub CLI",
			"description": "启用 github 工具（按操作分派的仓库、issue、PR、diff、搜索、检出、推送和 Actions 监视工作流）"
		},
		"gitlab.enabled": {
			"group": "可用工具",
			"label": "GitLab CLI",
			"description": "启用 gitlab 工具（按操作分派的项目、文件、issue、合并请求、讨论、搜索、检出、推送和 CI 流水线工作流）"
		},
		"github.cache.enabled": {
			"group": "GitHub",
			"label": "GitHub 视图缓存",
			"description": "将 forge 概览和 diff 缓存到 ~/.omp/cache/github-cache.db"
		},
		"github.cache.softTtlSec": {
			"group": "GitHub",
			"label": "GitHub 缓存软 TTL",
			"description": "缓存 forge 概览在此秒数后重新校验；diff 每次实时读取都会检查修订版本"
		},
		"github.cache.hardTtlSec": {
			"group": "GitHub",
			"label": "GitHub 缓存硬 TTL",
			"description": "缓存 forge 行和保留的 diff 快照的最长存续时间（秒；默认 7 天）"
		},
		"web_search.enabled": {
			"group": "可用工具",
			"label": "网页搜索",
			"description": "启用 web_search 工具以获取实时网页结果"
		},
		"security.enabled": {
			"group": "可用工具",
			"label": "安全",
			"description": "启用 OMP 原生的安全扫描规划、执行，以及只读的 security:// 资源命名空间"
		},
		"ask.enabled": {
			"group": "可用工具",
			"label": "提问",
			"description": "启用 ask 工具，向用户发起交互式提问"
		},
		"out.enabled": {
			"group": "可用工具",
			"label": "Out",
			"description": "允许代理在任务中途通过写入 out:// 回复，像普通回复一样显示且不结束当前回合。未设置时：交互式 TUI 开启，print、RPC 和 ACP 关闭"
		},
		"tools.intentTracing": {
			"group": "执行",
			"label": "意图追踪",
			"description": "要求代理在执行每次工具调用前说明其意图。未设置时：交互式 TUI 开启，print、RPC、ACP 和 SDK 会话关闭"
		},
		"tools.abortOnFabricatedResult": {
			"group": "执行",
			"label": "伪造工具结果时中止",
			"description": "启用带内工具调用时，一旦模型在回合中途开始编造工具结果就立即停止。禁用则让模型生成完毕，再丢弃伪造的续写内容"
		},
		"tools.maxTimeout": {
			"group": "执行",
			"label": "工具最大超时",
			"description": "代理可为任意工具设置的最大超时（秒，0 = 不限制）",
			"options": {
				"0": {
					"label": "不限制"
				},
				"30": {
					"label": "30 秒"
				},
				"60": {
					"label": "60 秒"
				},
				"120": {
					"label": "120 秒"
				},
				"300": {
					"label": "5 分钟"
				},
				"600": {
					"label": "10 分钟"
				}
			}
		},
		"async.enabled": {
			"group": "执行",
			"label": "异步执行",
			"description": "启用异步 bash 命令和后台任务执行"
		},
		"async.printWake": {
			"group": "执行",
			"label": "任务结果唤醒 Print 模式",
			"description": "在 print 模式（-p、--mode json）下，只要本次运行的后台任务仍在进行，最后一个提示词之后仍继续运行，并在每个任务有结果时于同一会话中开启新一轮；没有待处理的任务或结果时退出。关闭时：print 模式在提示词处理完后退出并取消正在运行的任务，缓慢的 bash/eval 调用也不会自动转入后台"
		},
		"async.widgets": {
			"group": "执行",
			"label": "实时任务小组件",
			"description": "为每个运行中的后台任务绘制实时小组件（由其输出生成图表、条形、状态网格），显示在 wait 卡片、任务胶囊和任务面板中，并为较长的 shell 命令生成一行说明。`widget` 模型角色（默认 `smol`）为每个任务编写一个规格和至多一条说明；后续更新无需再调用模型"
		},
		"wait.idleTimeout": {
			"group": "执行",
			"label": "Wait 空闲超时",
			"description": "没有新进展时，`wait` 等待代理自身的后台任务和服务多久后返回一份仍在运行的快照。阶梯：5 秒，连续等待时为 4 分钟。指定时长：每次都使用该窗口。无：只有任务或服务结束、收到消息、引导或中断才会结束等待。等待回复时仍使用阶梯",
			"options": {
				"ladder": {
					"label": "阶梯",
					"description": "默认；5 秒，连续等待时为 4 分钟"
				},
				"1m": {
					"label": "1 分钟"
				},
				"5m": {
					"label": "5 分钟"
				},
				"15m": {
					"label": "15 分钟"
				},
				"30m": {
					"label": "30 分钟"
				},
				"1h": {
					"label": "1 小时"
				},
				"none": {
					"label": "无",
					"description": "阻塞直到任务或服务结束，或收到消息"
				}
			}
		},
		"tools.commands": {
			"group": "发现与 MCP",
			"label": "工具命令",
			"description": "将少用（可按需发现）的工具挂载为 bash 命令，并提供由 schema 生成的 `--help`，而不是在每次请求时都发送它们的 schema。需要 bash 工具：没有 bash 的会话会保留所有已启用工具的顶层形式。禁用则将所有已启用工具暴露在顶层。"
		},
		"tools.commandDocs": {
			"group": "发现与 MCP",
			"label": "工具命令提示词文档",
			"description": "选择哪些挂载的命令在系统提示词中内联其 `--help` 文本。内置模式让核心工具内联，MCP 和扩展工具则按需提供。",
			"options": {
				"inline": {
					"label": "所有命令",
					"description": "为每个挂载的命令内联帮助。"
				},
				"builtins": {
					"label": "仅内置",
					"description": "内联内置帮助；MCP 和扩展帮助按需提供。"
				},
				"catalog": {
					"label": "仅目录",
					"description": "列出所有命令；按需运行 `--help`。"
				}
			}
		},
		"tools.commandInline": {
			"group": "发现与 MCP",
			"label": "工具命令内联帮助",
			"description": "当工具命令提示词文档为“仅内置”时，也内联名称匹配这些 glob 模式的动态命令（例如 mcp__context_mode_*）。选择“仅目录”时忽略此设置。"
		},
		"tools.commandNotices": {
			"group": "发现与 MCP",
			"label": "工具命令挂载通知",
			"description": "当 MCP 或扩展工具被挂载或卸载为命令时显示通知；模型仍会在下次提示词时得知该变更。"
		},
		"dev.autoqa": {
			"group": "开发者",
			"label": "自动 QA",
			"description": "自动上报工具问题（`report_issue`）。默认开启；首次上报会征求同意，拒绝后直到显式重新启用才会再次上报"
		},
		"dev.autoqaPush.endpoint": {
			"group": "开发者",
			"label": "自动 QA 推送端点",
			"description": "接收自动 QA JSON 报告的完整 URL（默认 https://qa.omp.sh/v1/grievances）"
		},
		"autoResume": {
			"group": "启动与更新",
			"label": "自动恢复",
			"description": "自动恢复当前目录中最近的会话。如果其模型无法恢复且模型回退被禁用，交互式启动会给出警告，并开启一个不带已保存历史的新会话"
		},
		"git.enabled": {
			"group": "Git",
			"label": "启用 Git 集成",
			"description": "在 TUI 中显示 git 分支、状态和 PR 信息，并监视仓库元数据。"
		},
		"git.childRepoDiscovery": {
			"group": "Git",
			"label": "发现子仓库",
			"description": "在仓库之外时，扫描直接子目录并采纳单个子检出，用于状态栏、git/PR 查询和提示词上下文。"
		},
		"theme.dark": {
			"group": "主题",
			"label": "深色主题",
			"description": "终端背景为深色时使用的主题"
		},
		"theme.light": {
			"group": "主题",
			"label": "浅色主题",
			"description": "终端背景为浅色时使用的主题"
		},
		"symbolPreset": {
			"group": "主题",
			"label": "符号预设",
			"description": "图标和符号使用的字形集（Unicode、Nerd Font 或 ASCII）",
			"options": {
				"unicode": {
					"label": "Unicode",
					"description": "标准符号（默认）"
				},
				"nerd": {
					"label": "Nerd Font",
					"description": "需要 Nerd Font，或支持 Glyph Protocol 的终端（图标随带内数据下发）"
				},
				"ascii": {
					"label": "ASCII",
					"description": "最大兼容性"
				}
			}
		},
		"colorBlindMode": {
			"group": "主题",
			"label": "色盲模式",
			"description": "diff 新增内容使用蓝色而非绿色"
		},
		"composer.shape": {
			"group": "输入框",
			"label": "输入框形状",
			"description": "输入编辑器和状态栏的视觉布局"
		},
		"composer.tokenRate": {
			"group": "输入框",
			"label": "生成速率",
			"description": "显示实时生成 tok/s 读数：显示在工作行上紧邻会话标题处，或原生输入框栏中思考级别之后，最后一次读数在回合之间保留。由流式增量估算，并在每条消息完成时按提供商计费的输出数校正。"
		},
		"composer.providerIcon": {
			"group": "输入框",
			"label": "提供商图标",
			"description": "在原生输入框栏中，模型名前显示提供商图标：优先使用 /model hub 中设置的图标（models.yml 中的 `providerIcons`），否则使用 Tern 为其提供的标志。"
		},
		"statusLine.preset": {
			"group": "状态栏",
			"label": "状态栏预设",
			"description": "预置的状态栏配置",
			"options": {
				"default": {
					"label": "默认",
					"description": "模型、路径、git、上下文、token、费用"
				},
				"minimal": {
					"label": "极简",
					"description": "仅路径和 git"
				},
				"compact": {
					"label": "紧凑",
					"description": "模型、git、费用、上下文"
				},
				"full": {
					"label": "完整",
					"description": "所有区段，包括时间"
				},
				"nerd": {
					"label": "Nerd",
					"description": "使用 Nerd Font 图标展示最多信息"
				},
				"ascii": {
					"label": "ASCII",
					"description": "不使用特殊字符"
				},
				"custom": {
					"label": "自定义",
					"description": "用户定义的区段"
				}
			}
		},
		"statusLine.separator": {
			"group": "状态栏",
			"label": "状态栏分隔符",
			"description": "区段之间的分隔符样式（内置 box 和 band 布局，或顶边框/顶带附着）",
			"options": {
				"powerline": {
					"label": "Powerline",
					"description": "实心箭头（Nerd Font）"
				},
				"powerline-thin": {
					"label": "细尖角",
					"description": "细箭头（Nerd Font）"
				},
				"slash": {
					"label": "斜杠",
					"description": "正斜杠"
				},
				"pipe": {
					"label": "竖线",
					"description": "使用竖线字符分隔"
				},
				"block": {
					"label": "方块",
					"description": "实心方块"
				},
				"none": {
					"label": "无",
					"description": "仅空格"
				},
				"ascii": {
					"label": "ASCII",
					"description": "大于号"
				}
			}
		},
		"statusLine.contextLine": {
			"group": "状态栏",
			"label": "上下文响应线",
			"description": "左右区段之间的线如何反映上下文用量（仅 box 输入框）",
			"options": {
				"off": {
					"label": "关闭",
					"description": "纯色强调线，无上下文反馈"
				},
				"percentage": {
					"label": "百分比",
					"description": "已用部分为强调色，其余变暗"
				},
				"annotated": {
					"label": "标注",
					"description": "百分比加上推测与自动压缩边界的刻度"
				},
				"embedded": {
					"label": "嵌入",
					"description": "带标注的线，并在量表中嵌入上下文百分比和窗口"
				}
			}
		},
		"statusLine.sessionAccent": {
			"group": "状态栏",
			"label": "会话强调色",
			"description": "使用会话名称的颜色作为编辑器边框和状态栏间隙的颜色"
		},
		"statusLine.transparent": {
			"group": "状态栏",
			"label": "透明状态栏",
			"description": "状态栏使用终端默认背景色，而不是主题的 `statusLineBg`。Powerline 端帽会被丢弃，因为它们需要对比填充才能衔接周围的终端。"
		},
		"statusLine.compactThinkingLevel": {
			"group": "状态栏",
			"label": "紧凑思考级别",
			"description": "将思考级别显示为模型名上的单个图标，而不是单独的 ` · <级别>` 后缀；在 Tern 的输入框中，显示为模型芯片的图标而非独立芯片（点击图标可循环切换）。"
		},
		"statusLine.showHookStatus": {
			"group": "状态栏",
			"label": "显示 Hook 状态",
			"description": "在状态栏下方显示 hook 状态消息"
		},
		"terminal.showImages": {
			"group": "图片",
			"label": "显示内联图片",
			"description": "在终端中内联渲染图片"
		},
		"images.autoResize": {
			"group": "图片",
			"label": "自动调整图片尺寸",
			"description": "将大图片缩放到最大 2000x2000，以获得更好的模型兼容性"
		},
		"images.blockImages": {
			"group": "图片",
			"label": "阻止图片",
			"description": "阻止将图片发送给 LLM 提供商"
		},
		"tui.resizeScrollback": {
			"group": "显示",
			"label": "调整回滚缓冲区",
			"description": "终端尺寸稳定调整后，如何刷新保留在终端回滚缓冲区中的会话记录行",
			"options": {
				"append": {
					"label": "追加",
					"description": "在保留的历史之下以新宽度重放会话记录"
				},
				"rebuild": {
					"label": "重建",
					"description": "清除所有终端回滚缓冲区，然后重放一份当前宽度的会话记录"
				},
				"preserve": {
					"label": "保留",
					"description": "仅重绘视口，历史保持原宽度换行"
				}
			}
		},
		"tui.screen": {
			"group": "显示",
			"label": "屏幕",
			"description": "普通终端中会话的绘制位置（Tern 自行绘制）：inline 将会话记录保留在终端回滚缓冲中；fullscreen 使用备用屏幕，输入框固定在底部，会话记录在 omp 内滚动（PgUp/PgDn、Ctrl+Home/Ctrl+End、鼠标滚轮），退出时写入终端，除非关闭「全屏退出会话记录」。拖动可选择文本；双击选择一个词，三击选择一行。󰘶+拖动（iTerm2 中为 Option+拖动）绕过 omp 的选择",
			"options": {
				"inline": {
					"label": "行内",
					"description": "在 shell 提示符下方绘制；已定型的输出进入终端回滚缓冲"
				},
				"fullscreen": {
					"label": "全屏",
					"description": "备用屏幕，输入框固定在底部，会话记录在 omp 内滚动"
				}
			}
		},
		"tui.copyOnSelect": {
			"group": "显示",
			"label": "全屏选中即复制",
			"description": "松开鼠标时复制全屏模式下的文本选择（默认开启）。"
		},
		"tui.wheelLines": {
			"group": "显示",
			"label": "全屏滚轮行数",
			"description": "全屏模式下每次滚轮事件滚动的行数；为零时跟随手势速度。"
		},
		"tui.fullscreenMouse": {
			"group": "显示",
			"label": "全屏鼠标",
			"description": "使用鼠标进行会话记录选择、滚动条与滚轮操作。关闭后选择交给终端处理，请改用键盘滚动。"
		},
		"tui.exitTranscript": {
			"group": "显示",
			"label": "全屏退出会话记录",
			"description": "退出时将会话记录写入普通屏幕。关闭后恢复原屏幕且不追加内容。"
		},
		"tui.scrollbar": {
			"group": "显示",
			"label": "全屏滚动条",
			"description": "内容溢出时显示全屏滚动条（默认开启）。"
		},
		"terminal.showProgress": {
			"group": "显示",
			"label": "终端原生进度",
			"description": "代理或上下文维护运行时发送 OSC 9;4 不确定进度（Tern 中始终开启）"
		},
		"terminal.programStatus": {
			"group": "显示",
			"label": "程序状态（OSC 7501）",
			"description": "通过 OSC 7501 上报代理正在工作、等待你输入、已完成或已失败，供终端标签页指示器和代理收件箱使用"
		},
		"tui.textSizing": {
			"group": "显示",
			"label": "大标题（Kitty）",
			"description": "使用 Kitty 的 OSC 66 文本缩放协议以 2 倍大小渲染 Markdown 一级标题。仅在 Kitty 终端生效，其他终端忽略。默认关闭。"
		},
		"tui.colorfulMarkdown": {
			"group": "显示",
			"label": "多彩 Markdown",
			"description": "使用主题 ANSI 调色板为分级标题、粗体与斜体文本、行内代码和表头上色。关闭后标题统一使用一种颜色，粗体/斜体保持朴素样式。"
		},
		"tui.renderMermaid": {
			"group": "显示",
			"label": "渲染 Mermaid 图表",
			"description": "将 Mermaid 围栏代码块渲染为 ASCII 图表"
		},
		"tui.codeFrame": {
			"group": "显示",
			"label": "代码块边框",
			"description": "在一条携带语言名的虚线与一条纯线之间绘制代码块，替代字面的 ``` 行（缩进代码块同样适用）。选中代码行会复制同样的文本；选中整个代码块会复制这两条线，而不是 ``` 围栏。仅适用于普通终端，原生视图会忽略此项。"
		},
		"tui.renderSvg": {
			"group": "显示",
			"label": "渲染 SVG 图形",
			"description": "允许代理用 SVG 绘制图表，在支持图形显示的终端中以内联图像渲染"
		},
		"tui.renderEmbeds": {
			"group": "显示",
			"label": "渲染内嵌图片与页面",
			"description": "允许代理用 <img> 展示图片、用 <iframe> 展示网页（包括远程地址）并加载它们，在支持图形显示的终端中内联绘制"
		},
		"tui.autoGraph": {
			"group": "显示",
			"label": "表格自动绘图",
			"description": "在支持图形显示的终端中，于代理回答里的数值表格下方绘制图表，使用你的主题配色",
			"options": {
				"auto": {
					"label": "自动",
					"description": "当 judge 角色解析为原生 TypeSafe jev 模型时用智能，否则用始终"
				},
				"smart": {
					"label": "智能",
					"description": "由 judge 模型细化每张图表：类型、列、行名与分组、刻度、哪个方向更优以及标题"
				},
				"always": {
					"label": "始终",
					"description": "使用内置最佳猜测为所有看起来是数值的表格绘图"
				},
				"off": {
					"label": "关闭",
					"description": "保持表格原样"
				}
			}
		},
		"tui.reactions": {
			"group": "显示",
			"label": "代理表情回应",
			"description": "允许代理在其气泡上用表情徽标回应你的消息"
		},
		"tui.codexResetFireworks": {
			"group": "显示",
			"label": "Codex 重置烟花",
			"description": "用位于顶部三分之一的烟花浮层庆祝计划外的 Codex 每周用量重置和新入账的已保存重置，浮层会保留直到 󱊷"
		},
		"tui.titleState": {
			"group": "显示",
			"label": "终端标题运行状态",
			"description": "在终端标题的分隔符中显示代理运行状态——工作时为动画 spinner（WSL 下为静态 ':'），轮到你时为 '>'，代理等待你时为 '!'"
		},
		"tui.titleSpinner": {
			"group": "显示",
			"label": "终端标题 spinner",
			"description": "终端标题中工作状态 spinner 的字形集——居中的盲文扫掠、经典盲文扫掠、盈亏月相、单点循环或 ASCII 安全线条",
			"options": {
				"centered": {
					"label": "居中",
					"description": "三点 ⠙⠸⢰⣠ 绕满整格，居中于标题（默认）"
				},
				"braille": {
					"label": "盲文",
					"description": "经典 ⠋⠙⠹ 扫掠，位于标题旁偏上位置"
				},
				"pulse": {
					"label": "月相",
					"description": "月相由 ○◑● 渐满后渐亏"
				},
				"dots": {
					"label": "点",
					"description": "单个盲文点循环"
				},
				"line": {
					"label": "线条",
					"description": "ASCII - \\ | /，适用于不含盲文字形的字体"
				}
			}
		},
		"tui.spinnerInterval": {
			"group": "显示",
			"label": "spinner 间隔（毫秒）",
			"description": "每个 spinner（包括终端标题）相邻帧之间的毫秒数；为 0 显示静态字形。未设置时跟随「动效」",
			"options": {
				"0": {
					"label": "静态",
					"description": "无动画"
				},
				"80": {
					"label": "80 毫秒",
					"description": "12.5 帧/秒"
				},
				"250": {
					"label": "250 毫秒",
					"description": "4 帧/秒"
				},
				"1000": {
					"label": "1 秒",
					"description": "1 帧/秒"
				}
			}
		},
		"tui.maxFps": {
			"group": "显示",
			"label": "最大帧率",
			"description": "TUI 重绘频率的上限，包含流式文本。按键回显保持 30 fps，因此你输入的窗格仍保持响应",
			"options": {
				"1": {
					"label": "1 fps",
					"description": "最低"
				},
				"4": {
					"label": "4 fps",
					"description": "安静模式，适合多窗格"
				},
				"15": {
					"label": "15 fps"
				},
				"30": {
					"label": "30 fps",
					"description": "默认"
				}
			}
		},
		"tui.showLinkUrl": {
			"group": "显示",
			"label": "链接 URL",
			"description": "在具名 Markdown 链接后用括号显示目标 URL；关闭后仅在终端超链接使标签可点击时隐藏它"
		},
		"tui.hyperlinks": {
			"group": "显示",
			"label": "终端超链接",
			"description": "将路径和 URL 包装为 OSC 8 超链接，以便在终端中原生点击打开（auto：自动检测支持；off：从不；always：无条件）"
		},
		"tui.mouse": {
			"group": "显示",
			"label": "鼠标点击聚焦",
			"description": "在主会话中捕获鼠标点击，使实时子代理卡片和 HUD 行可点击聚焦，并在悬停时高亮目标，扩展拥有的链接上的点击会传给对应扩展（链接提示键可无需鼠标选取它们）。开启时原生文本选择变为 󰘶+拖动，且在行内模式下鼠标捕获会阻止原生滚轮滚动——终端改为把滚轮刻度上报给 omp——因此请使用终端的键盘回滚按键滚动，或关闭此项"
		},
		"tui.tight": {
			"group": "显示",
			"label": "紧凑布局",
			"description": "移除终端输出标准的一格水平内缩；消息气泡和工具框仍保留其内边距"
		},
		"display.shimmer": {
			"group": "显示",
			"label": "流光",
			"description": "工作/加载消息的动画样式；在动效减弱或无动效时关闭",
			"options": {
				"classic": {
					"label": "经典",
					"description": "柔和的余弦波扫过文本"
				},
				"kitt": {
					"label": "KITT 扫描灯",
					"description": "《霹雳游侠》1982 风格的红灯左右反弹"
				},
				"disabled": {
					"label": "禁用",
					"description": "无动画；静态弱化文本"
				}
			}
		},
		"tui.motion": {
			"group": "显示",
			"label": "动效",
			"description": "统一控制 spinner、流光和装饰性闪烁/淡入淡出的开关。流式文本不受影响（见「最大帧率」）。你手动设置的 spinner 间隔仍然优先",
			"options": {
				"full": {
					"label": "完整",
					"description": "每个动画按各自的设置运行（默认）"
				},
				"reduced": {
					"label": "减弱",
					"description": "spinner 为 250 毫秒，无流光，无闪烁/淡入淡出"
				},
				"none": {
					"label": "无",
					"description": "spinner 与标题为静态，无流光，无闪烁/淡入淡出"
				}
			}
		},
		"display.pinnedAgents": {
			"group": "显示",
			"label": "固定代理",
			"description": "编辑器上方的固定实时代理跳转列表（off 隐藏；collapsed 显示几行并带展开器；full 全部列出）",
			"options": {
				"off": {
					"label": "关闭",
					"description": "隐藏固定跳转列表"
				},
				"collapsed": {
					"label": "折叠",
					"description": "显示几行并带展开器"
				},
				"full": {
					"label": "完整",
					"description": "始终列出所有实时代理"
				}
			}
		},
		"display.subagentLivePreview": {
			"group": "显示",
			"label": "子代理实时预览",
			"description": "在每个固定子代理的行下方显示其当前（或最近一次）工具调用"
		},
		"display.smoothStreaming": {
			"group": "显示",
			"label": "平滑流式输出",
			"description": "在数据块到达时平滑地展示助手文本和流式工具输入（Tern 会自行逐字输出助手文本）"
		},
		"display.toolActivity": {
			"group": "显示",
			"label": "工具活动",
			"description": "模型发起的工具调用在会话记录中的显示方式（concise 每次调用只绘制一行状态；工具输出开关可展开完整卡片）",
			"options": {
				"detailed": {
					"label": "详细",
					"description": "完整工具卡片，包含参数和输出预览"
				},
				"concise": {
					"label": "简洁",
					"description": "每次调用一行：时间、状态、工具和意图；不显示参数与输出"
				},
				"hidden": {
					"label": "隐藏",
					"description": "在会话记录中隐藏工具调用和结果"
				}
			}
		},
		"display.showTokenUsage": {
			"group": "显示",
			"label": "显示 Token 用量",
			"description": "在助手消息上显示每轮 token 用量"
		},
		"display.showTurnTime": {
			"group": "显示",
			"label": "显示轮次耗时",
			"description": "在助手消息的用量行显示从提交提示词到让出的总耗时（含工具调用）"
		},
		"display.cacheMissMarker": {
			"group": "显示",
			"label": "缓存未命中标记",
			"description": "在请求丢失（未命中）提示词缓存的助手轮次后显示分隔线"
		},
		"display.shellVisualization": {
			"group": "显示",
			"label": "Shell 可视化",
			"description": "将 bash 命令以交互式执行可视化呈现，而不是纯文本 shell 命令"
		},
		"display.advisorCollapsedLines": {
			"group": "显示",
			"label": "顾问卡片折叠行数",
			"description": "折叠的顾问卡片在标题下方最多显示的注释行数（0 保留完整预览；可用工具输出开关展开）",
			"options": {
				"0": {
					"label": "不限制",
					"description": "默认。"
				},
				"1": {
					"label": "1 行"
				},
				"2": {
					"label": "2 行"
				},
				"3": {
					"label": "3 行"
				},
				"5": {
					"label": "5 行"
				}
			}
		},
		"display.collapseCompacted": {
			"group": "显示",
			"label": "折叠已压缩历史",
			"description": "在实时会话记录中将压缩前的历史折叠到摘要分隔线之后；禁用后在每个压缩点保留分隔线并内联显示完整会话记录"
		},
		"showHardwareCursor": {
			"group": "显示",
			"label": "显示硬件光标",
			"description": "显示终端光标以支持输入法"
		},
		"tui.imeSafeCursor": {
			"group": "显示",
			"label": "输入法安全提示词布局",
			"description": "将提示词的下边框移至单独一行，避免 macOS 输入法预编辑将其挤走。需要开启「显示硬件光标」。"
		},
		"steeringMode": {
			"group": "输入",
			"label": "引导模式",
			"description": "代理工作时如何处理排队消息"
		},
		"followUpMode": {
			"group": "输入",
			"label": "后续消息模式",
			"description": "一轮结束后如何处理后续消息队列"
		},
		"interruptMode": {
			"group": "输入",
			"label": "中断模式",
			"description": "引导消息何时中断工具执行"
		},
		"btw.inject": {
			"group": "输入",
			"label": "/btw 引导注入",
			"description": "当你向 /btw 索取引导提示词时，它会在 <inject> 标签中起草一条并在回答中高亮；Alt+I（app.btw.inject）会将其发送到主会话"
		},
		"tui.vimMode": {
			"group": "输入",
			"label": "Vim 编辑模式",
			"description": "模态提示词编辑。󱊷 退出插入模式；普通模式支持 hjkl、0、$、^、w、b、e、gg、G、计数、x/D/C、dd/yy、p 和 u；操作符可配合动作或文本对象（diw、ca(、dap）；v/V 进入可视选择，y 复制、d 删除"
		},
		"tui.vimModeDisplay": {
			"group": "输入",
			"label": "Vim 模式指示器",
			"description": "当前 Vim 模式在状态栏中的显示方式",
			"options": {
				"text": {
					"label": "文本",
					"description": "完整模式名——NORMAL、INSERT、VISUAL、V-LINE、REPLACE"
				},
				"icon": {
					"label": "图标",
					"description": "每种模式一个紧凑字形"
				},
				"none": {
					"label": "隐藏",
					"description": "不显示模式；正在输入的命令仍会由「Vim 显示命令」显示"
				}
			}
		},
		"tui.vimShowCommand": {
			"group": "输入",
			"label": "Vim 显示命令",
			"description": "在状态栏显示正在输入的命令，类似 Vim 的 showcmd：在最后的 d 之前显示 15d。即使模式指示器被隐藏也会显示"
		},
		"tui.vimYankToClipboard": {
			"group": "输入",
			"label": "Vim 复制同步到剪贴板",
			"description": "每次 Vim 复制同时写入系统剪贴板，等同于 Vim 的 clipboard=unnamed。关闭后仅 \"+y 和 \"*y 会写入"
		},
		"tui.vimStartMode": {
			"group": "输入",
			"label": "Vim 起始模式",
			"description": "每个新提示词的初始模式：启动时、每次发送消息后以及对话框文本框中",
			"options": {
				"insert": {
					"label": "插入",
					"description": "可直接输入；按 Escape 进入普通模式"
				},
				"normal": {
					"label": "普通",
					"description": "从 Vim 命令开始；用 i、a、o 等进入输入"
				}
			}
		},
		"loop.mode": {
			"group": "输入",
			"label": "循环模式",
			"description": "重新提交提示词之前，/loop 各次迭代之间执行的操作",
			"options": {
				"prompt": {
					"label": "提示词",
					"description": "将提示词作为后续消息重新提交（当前行为）"
				},
				"compact": {
					"label": "压缩",
					"description": "压缩会话上下文，然后重新提交提示词"
				},
				"reset": {
					"label": "重置",
					"description": "开启新会话，然后重新提交提示词"
				}
			}
		},
		"loop.conditionTimeoutMs": {
			"group": "输入",
			"label": "循环条件超时（毫秒）",
			"description": "`/loop --while` / `--until` 条件命令的最长等待时间，超时即视为异常并停止循环。设为 0 则无限等待",
			"options": {
				"0": {
					"label": "不限制"
				},
				"10000": {
					"label": "10 秒"
				},
				"30000": {
					"label": "30 秒"
				},
				"120000": {
					"label": "2 分钟"
				}
			}
		},
		"composer.recallClearedDrafts": {
			"group": "输入",
			"label": "召回已清除草稿",
			"description": "将用 Ctrl+C 清除的草稿保留在本地 ↑/↓ 历史中直到退出；禁用后仅影响之后的清除操作"
		},
		"doubleEscapeAction": {
			"group": "输入",
			"label": "双击 Esc 动作",
			"description": "在输入框为空时连按两次 󱊷 的行为：打开会话记录回退选择器、打开会话树，或不做任何操作"
		},
		"input.bareExitOnEmptySession": {
			"group": "输入",
			"label": "空会话直接退出",
			"description": "在首条消息之前仅提交 `exit`、`quit` 或 `q`（任意大小写）即退出，而不是发给模型"
		},
		"input.bareSlashCommands": {
			"group": "输入",
			"label": "免斜杠命令",
			"description": "仅提交命令名而不带前导 `/`（例如 `model`、`compact`）时执行该斜杠命令；会话已有消息后需按两次 Enter 确认"
		},
		"treeFilterMode": {
			"group": "输入",
			"label": "会话树筛选",
			"description": "打开会话树时的默认筛选模式"
		},
		"autocompleteMaxVisible": {
			"group": "输入",
			"label": "自动补全条目数",
			"description": "自动补全下拉框最多显示的条目数（3-20）",
			"options": {
				"3": {
					"label": "3 项"
				},
				"5": {
					"label": "5 项"
				},
				"7": {
					"label": "7 项"
				},
				"10": {
					"label": "10 项"
				},
				"15": {
					"label": "15 项"
				},
				"20": {
					"label": "20 项"
				}
			}
		},
		"spelling.typoDetection": {
			"group": "输入",
			"label": "拼写错误检测（macOS）",
			"description": "使用当前生效的 macOS 词典标记提示词中拼错的单词"
		},
		"spelling.autocomplete": {
			"group": "输入",
			"label": "单词自动补全",
			"description": "以内联提示显示预测的单词补全：󰌒 接受并补空格，→ 接受但不补空格",
			"options": {
				"off": {
					"label": "关闭",
					"description": "不进行单词补全"
				},
				"auto": {
					"label": "自动",
					"description": "N-gram（无需下载任何内容）"
				},
				"ngram": {
					"label": "N-gram",
					"description": "从提示词历史中学习你的用词"
				},
				"smollm": {
					"label": "SmolLM",
					"description": "与 N-gram 混合的端侧小型语言模型（首次使用时下载权重）"
				}
			}
		},
		"composer.predictions": {
			"group": "输入",
			"label": "输入框预测",
			"description": "一轮对话结束后，让当前模型预测你的下一条消息，并以幽灵文本显示在空输入框中；按 󰌒 或 → 插入但不发送。额外用量：每个完成的回合都会针对整个会话多发一次计费请求（计入 /stats）"
		},
		"composer.predictionAlternatives": {
			"group": "输入",
			"label": "预测备选",
			"description": "请求最多四个不同预测而非一个，最可能的排在最前。幽灵文本显示与你的草稿匹配的第一个；插入一个后可再按 󰌒 选择另一个。同一次请求会多返回一些输出 token"
		},
		"spelling.autocorrect": {
			"group": "输入",
			"label": "自动更正（macOS）",
			"description": "在单词输入完成后应用 macOS 有把握的拼写更正"
		},
		"emojiAutocomplete": {
			"group": "输入",
			"label": "Emoji 自动补全",
			"description": "根据 `:name:` 短代码推荐 emoji，并展开 `:D`、`:-)` 等文本表情符号"
		},
		"paste.largeMenuThreshold": {
			"group": "输入",
			"label": "大段粘贴菜单",
			"description": "当粘贴内容达到此行数时，提供菜单以将其包裹为代码块、包裹为 XML 标签，或保存到文件。设为 0 可禁用菜单（大段粘贴仍会折叠为小标签块）。",
			"options": {
				"0": {
					"label": "关闭"
				},
				"100": {
					"label": "100 行"
				},
				"250": {
					"label": "250 行"
				},
				"500": {
					"label": "500 行"
				},
				"1000": {
					"label": "1000 行"
				}
			}
		},
		"startup.quiet": {
			"group": "启动与更新",
			"label": "静默启动",
			"description": "跳过欢迎界面和启动状态消息"
		},
		"startup.modelScopeNotice": {
			"group": "启动与更新",
			"label": "模型范围提示",
			"description": "启动时，若 --models 或 enabledModels 限定了模型范围，则列出 Ctrl+P 可循环切换的模型。静默启动仍会抑制该提示。"
		},
		"startup.showSplash": {
			"group": "启动与更新",
			"label": "显示启动画面",
			"description": "正常交互式启动时显示完整的动画启动画面，且不重新运行设置。静默启动仍会抑制它。"
		},
		"startup.setupWizard": {
			"group": "启动与更新",
			"label": "设置向导",
			"description": "每个设置版本仅显示一次新增的引导步骤"
		},
		"startup.checkUpdate": {
			"group": "启动与更新",
			"label": "检查更新",
			"description": "启动时检查 omp 更新"
		},
		"update.channel": {
			"group": "启动与更新",
			"label": "更新通道",
			"description": "omp update 与启动时更新检查所使用的更新通道",
			"options": {
				"stable": {
					"label": "稳定版"
				},
				"canary": {
					"label": "金丝雀版"
				}
			}
		},
		"update.auto": {
			"group": "启动与更新",
			"label": "自动更新",
			"description": "启动时在后台安装 omp 更新；下次启动即运行新版本"
		},
		"marketplace.autoUpdate": {
			"group": "启动与更新",
			"label": "插件市场自动更新",
			"description": "启动时检查插件更新",
			"options": {
				"off": {
					"label": "关闭",
					"description": "不检查插件更新"
				},
				"notify": {
					"label": "通知",
					"description": "启动时检查，并在有更新时通知"
				},
				"auto": {
					"label": "自动",
					"description": "启动时检查并自动安装更新"
				}
			}
		},
		"startup.changelogMode": {
			"group": "启动与更新",
			"label": "启动更新日志",
			"description": "选择更新说明以摘要、完整详情还是隐藏方式显示",
			"options": {
				"summary": {
					"label": "摘要",
					"description": "显示发布与变更数量，并提示 /changelog"
				},
				"expanded": {
					"label": "展开",
					"description": "完整显示最近的发布说明"
				},
				"hidden": {
					"label": "隐藏",
					"description": "启动时不显示发布说明"
				}
			}
		},
		"magicKeywords.enabled": {
			"group": "魔法关键词",
			"label": "魔法关键词",
			"description": "为独立的 ultrathink、chillax、orchestrate、workflowz、jevify 关键词启用隐藏提示"
		},
		"magicKeywords.ultrathink": {
			"group": "魔法关键词",
			"label": "Ultrathink 关键词",
			"description": "允许独立的 ultrathink 请求最大程度的自动思考，并附加其隐藏提示"
		},
		"magicKeywords.chillax": {
			"group": "魔法关键词",
			"label": "Chillax 关键词",
			"description": "允许独立的 chillax 将思考降至模型的最低努力程度（支持逐消息努力程度的模型即使在一轮中途也可），并附加其隐藏提示"
		},
		"magicKeywords.orchestrate": {
			"group": "魔法关键词",
			"label": "Orchestrate 关键词",
			"description": "允许独立的 orchestrate 附加其隐藏的多代理编排提示"
		},
		"magicKeywords.workflow": {
			"group": "魔法关键词",
			"label": "Workflow 关键词",
			"description": "允许独立的 workflowz 附加其隐藏的 eval 工作流提示"
		},
		"magicKeywords.jevify": {
			"group": "魔法关键词",
			"label": "Jevify 关键词",
			"description": "允许独立的 jevify 附加其隐藏的批量判断分类提示"
		},
		"completion.notify": {
			"group": "通知",
			"label": "完成通知",
			"description": "当代理完成一个回合或计划待审批时通知"
		},
		"error.notify": {
			"group": "通知",
			"label": "错误通知",
			"description": "当代理因错误停止时通知"
		},
		"ask.timeout": {
			"group": "通知",
			"label": "询问超时",
			"description": "在此秒数后提交询问表单的当前值（你预选的答案）（0 表示禁用）。同时约束 cfg:// 审批提示；未获答复的审批将拒绝写入，而不是自动提交",
			"options": {
				"0": {
					"label": "禁用"
				},
				"15": {
					"label": "15 秒"
				},
				"30": {
					"label": "30 秒"
				},
				"60": {
					"label": "60 秒"
				},
				"120": {
					"label": "120 秒"
				}
			}
		},
		"ask.notify": {
			"group": "通知",
			"label": "询问通知",
			"description": "当询问工具正在等待输入时通知"
		},
		"pty.notify": {
			"group": "通知",
			"label": "控制台通知",
			"description": "当交互式控制台（bash `pty`）正在等待你操作时通知"
		},
		"recap.enabled": {
			"group": "通知",
			"label": "空闲回顾",
			"description": "终端空闲后，生成一份关于当前进展的简短 LLM 回顾"
		},
		"recap.idleSeconds": {
			"group": "通知",
			"label": "空闲回顾延迟",
			"description": "显示回顾前需等待的空闲秒数",
			"options": {
				"60": {
					"label": "1 分钟"
				},
				"120": {
					"label": "2 分钟"
				},
				"240": {
					"label": "4 分钟"
				},
				"300": {
					"label": "5 分钟"
				},
				"600": {
					"label": "10 分钟"
				}
			}
		},
		"images.urls.enabled": {
			"group": "视觉",
			"label": "以 URL 提供图片",
			"description": "将发出的图片通过配置的后端链发布，并向支持抓取 URL 的提供商发送短 URL，而不是内联 base64。当所有后端或提供商抓取失败时自动回退为内联"
		},
		"images.urls.backends": {
			"group": "视觉",
			"label": "图片 URL 后端",
			"description": "发布图片以供提供商访问时按顺序尝试的目标",
			"options": {
				"imgur": {
					"label": "Imgur",
					"description": "上传需要 Imgur 访问令牌或客户端 ID。"
				},
				"imageshack": {
					"label": "ImageShack",
					"description": "该 API 需要付费订阅。"
				},
				"flickr": {
					"label": "Flickr",
					"description": "图片托管"
				},
				"chevereto": {
					"label": "Chevereto",
					"description": "自托管"
				},
				"vgyme": {
					"label": "vgy.me",
					"description": "图片托管"
				},
				"dropbox": {
					"label": "Dropbox",
					"description": "云端文件"
				},
				"ftp": {
					"label": "FTP / FTPS / SFTP",
					"description": "文件传输"
				},
				"onedrive": {
					"label": "OneDrive",
					"description": "云端文件"
				},
				"google-drive": {
					"label": "Google Drive",
					"description": "云端文件"
				},
				"puush": {
					"label": "puush 兼容端点",
					"description": "公共服务已停运；需要替代端点。"
				},
				"box": {
					"label": "Box",
					"description": "云端文件"
				},
				"amazon-s3": {
					"label": "Amazon S3",
					"description": "S3"
				},
				"google-cloud-storage": {
					"label": "Google Cloud Storage",
					"description": "对象存储"
				},
				"azure-storage": {
					"label": "Azure Blob Storage",
					"description": "对象存储"
				},
				"backblaze-b2": {
					"label": "Backblaze B2",
					"description": "可配置原生 B2 应用密钥或 S3 兼容访问密钥。"
				},
				"owncloud": {
					"label": "ownCloud / Nextcloud",
					"description": "WebDAV"
				},
				"mediafire": {
					"label": "MediaFire 兼容端点",
					"description": "公共 API 已弃用；需要替代端点。"
				},
				"sendspace": {
					"label": "SendSpace 兼容端点",
					"description": "公共发现 API 已弃用；需要替代端点。"
				},
				"localhostr": {
					"label": "Hostr 兼容端点",
					"description": "公共服务已离线；需要替代端点。"
				},
				"lambda": {
					"label": "Lambda 兼容端点",
					"description": "公共服务已离线；需要替代端点。"
				},
				"pomf": {
					"label": "Pomf",
					"description": "Pomf"
				},
				"uguu": {
					"label": "Uguu",
					"description": "公共上传约三小时后过期。"
				},
				"seafile": {
					"label": "Seafile",
					"description": "云端文件"
				},
				"s-ul": {
					"label": "s-ul",
					"description": "文件托管"
				},
				"lobfile": {
					"label": "LobFile 兼容端点",
					"description": "公共服务已离线；需要替代端点。"
				},
				"transfer-sh": {
					"label": "transfer.sh 兼容端点",
					"description": "已停运的公共端点已被屏蔽；需要自托管替代。"
				},
				"plik": {
					"label": "Plik",
					"description": "自托管"
				},
				"shared-folder": {
					"label": "共享文件夹",
					"description": "文件系统"
				},
				"catbox": {
					"label": "Catbox",
					"description": "匿名托管"
				},
				"litterbox": {
					"label": "Litterbox",
					"description": "上传内容为临时性质。"
				},
				"0x0": {
					"label": "0x0.st",
					"description": "公共上传在按文件大小确定的保留期后过期。"
				},
				"tmpfiles": {
					"label": "tmpfiles.org",
					"description": "公共上传为临时性质。"
				},
				"discord": {
					"label": "Discord",
					"description": "即时消息"
				},
				"provider-files": {
					"label": "模型提供商文件",
					"description": "提供商文件引用是 API 内部引用，而非公开图片 URL。"
				},
				"direct": {
					"label": "直接公开 URL",
					"description": "本地服务"
				},
				"cloudflared": {
					"label": "Cloudflare 快速隧道",
					"description": "隧道"
				},
				"ngrok": {
					"label": "ngrok",
					"description": "隧道"
				},
				"tailscale": {
					"label": "Tailscale Funnel",
					"description": "隧道"
				},
				"ssh": {
					"label": "SSH 反向隧道",
					"description": "隧道"
				},
				"command": {
					"label": "上传命令",
					"description": "外部命令"
				},
				"localhost-run": {
					"label": "localhost.run",
					"description": "隧道"
				},
				"pinggy": {
					"label": "Pinggy",
					"description": "隧道"
				},
				"devtunnel": {
					"label": "Microsoft 开发隧道",
					"description": "devtunnel CLI 需在本地登录。"
				},
				"zrok": {
					"label": "zrok",
					"description": "需启用本地 zrok 环境。"
				},
				"bore": {
					"label": "bore",
					"description": "隧道"
				},
				"named-cloudflared": {
					"label": "命名 Cloudflare 隧道",
					"description": "隧道"
				},
				"r2": {
					"label": "Cloudflare R2",
					"description": "S3"
				},
				"tigris": {
					"label": "Tigris",
					"description": "S3"
				},
				"minio": {
					"label": "MinIO",
					"description": "S3"
				},
				"garage": {
					"label": "Garage",
					"description": "S3"
				}
			}
		},
		"images.urls.command": {
			"group": "视觉",
			"label": "图片上传命令",
			"description": "命令后端的 argv 模板；`{file}` 为图片路径，`{mime}`/`{ext}` 可选。使用 stdout 上打印的最后一个 URL（例如 `pasta -b -f {file}`）"
		},
		"images.urls.publicBaseUrl": {
			"group": "视觉",
			"label": "图片 URL 公共基础地址",
			"description": "位于 blob 服务器之前、可外部访问的基础 URL（ssh 必需，direct 可选）"
		},
		"images.urls.ttlHours": {
			"group": "视觉",
			"label": "图片 URL 有效期（小时）",
			"description": "本地托管图片 URL 的服务窗口，从会话最后一次发送它们时开始计时；恢复会话会在同一链接上重新计时。设为 0 时，只要 broker 仍在运行，链接就保持有效"
		},
		"images.urls.bindHost": {
			"group": "视觉",
			"label": "图片 URL 绑定主机",
			"description": "blob 服务器绑定的主机；隧道使用回环地址，直接提供使用 0.0.0.0"
		},
		"images.urls.sshTarget": {
			"group": "视觉",
			"label": "图片 URL SSH 目标",
			"description": "ssh 反向转发的 user@host 目标"
		},
		"images.urls.sshRemotePort": {
			"group": "视觉",
			"label": "图片 URL SSH 远程端口",
			"description": "ssh 反向转发的远程监听端口，由你的 Web 服务器代理到"
		},
		"session.worktreeScope": {
			"group": "启动与更新",
			"label": "恢复工作区范围",
			"description": "选择恢复选择器的当前文件夹是否包含其他仓库工作区的会话",
			"options": {
				"directory": {
					"label": "此目录",
					"description": "仅包含为此目录保存的会话"
				},
				"repo": {
					"label": "仓库工作区",
					"description": "同时包含同级工作区的会话"
				}
			}
		},
		"power.sleepPrevention": {
			"group": "电源",
			"label": "阻止睡眠",
			"description": "在代理运行回合时阻止系统睡眠；空闲会话（包括等待后台任务的会话）不会保持阻止。每一级别都是累积的——会包含所有更低级别的标志。",
			"options": {
				"off": {
					"label": "关闭",
					"description": "不阻止任何睡眠"
				},
				"idle": {
					"label": "阻止空闲睡眠",
					"description": "代理运行回合时保持系统唤醒（macOS `caffeinate -i`）"
				},
				"display": {
					"label": "阻止显示器睡眠",
					"description": "同时防止显示器空闲休眠（macOS `caffeinate -i -d`）"
				},
				"system": {
					"label": "阻止系统睡眠",
					"description": "此外在接入电源时阻止所有系统睡眠，并声明用户处于活动状态（macOS `caffeinate -i -d -s -u`）"
				}
			}
		},
		"prewalk.enabled": {
			"group": "预检",
			"label": "启用 Prewalk",
			"description": "以当前模型开始，在计划提示产生的待办列表出现后的首次编辑/写入时，切换到快速/低成本模型（默认为 'smol' 角色）——由强模型规划、提交待办并在交接前开始实现。可通过 --prewalk / --no-prewalk 按会话覆盖。"
		},
		"prewalk.from": {
			"group": "预检",
			"label": "Prewalk 规划模型",
			"description": "用于规划的模型或角色（默认 '@default'）：/prewalk restart 会回到它，自动 Prewalk 的升级模式会先把前置推理较重的任务移到它上面规划。"
		},
		"prewalk.into": {
			"group": "预检",
			"label": "Prewalk 目标模型",
			"description": "prewalk 在首次编辑/写入时交接到的模型或角色（默认 '@smol'）：适用于 /prewalk、/prewalk restart、启用 Prewalk 与 --prewalk。自动 prewalk 使用自己的目标。"
		},
		"prewalk.auto": {
			"group": "预检",
			"label": "自动 Prewalk",
			"description": "通过 'judge' 角色解析出的原生评审器判断每个新的顶层用户任务是否把高难度推理前置。需要原生评审器；没有时不做任何分类。与“启用 Prewalk”相互独立。",
			"options": {
				"off": {
					"label": "关闭",
					"description": "从不为 prewalk 分类提示词"
				},
				"suggest": {
					"label": "建议",
					"description": "对每个任务进行分类并报告决定，以及升级模式是否会在另一个模型上规划，但不预备 prewalk"
				},
				"on": {
					"label": "开启",
					"description": "对高置信度的前置推理任务，预备从当前模型到自动目标的交接；下一个任务会重新从规划模型开始"
				},
				"escalate": {
					"label": "升级",
					"description": "与“开启”类似，但先用 Prewalk 规划模型（prewalk.from）规划：高置信度的前置推理任务会在设置前移到该模型，并从它交接；下一个任务会回到本任务开始时的位置。当规划模型已是当前模型时，其行为等同“开启”，只是此时 '@initial' 没有可交接回去的对象"
				}
			}
		},
		"prewalk.autoTarget": {
			"group": "预检",
			"label": "自动 Prewalk 目标",
			"description": "自动 prewalk 在首次编辑/写入时交接到的模型或角色（默认 '@smol'）。'@initial'（仅升级模式）会交接回任务开始时的模型和思考级别。"
		},
		"providers.maxInFlightRequests": {
			"group": "服务",
			"label": "最大并发请求数",
			"description": "每个提供商 id（例如 \"openai\" 或 \"anthropic\"）的最大并发 LLM 请求数，在使用此配置根的本地 omp 进程之间共享。未列出的提供商不限。"
		},
		"images.describeForTextModels": {
			"group": "视觉",
			"label": "为文本模型描述图片",
			"description": "当图片被附加到不支持视觉的模型时，将其保存到 local:// 下，并注入来自支持视觉模型的描述，而不是直接丢弃"
		},
		"defaultThinkingLevel": {
			"group": "思考",
			"label": "思考级别",
			"description": "支持思考的模型的推理深度",
			"options": {
				"auto": {
					"label": "自动",
					"description": "按每条提示词自动判断"
				},
				"minimal": {
					"label": "最小",
					"description": "极简推理（约 1k token）"
				},
				"low": {
					"label": "低",
					"description": "轻度推理（约 2k token）"
				},
				"medium": {
					"label": "中",
					"description": "中等推理（约 8k token）"
				},
				"high": {
					"label": "高",
					"description": "深度推理（约 16k token）"
				},
				"xhigh": {
					"label": "极高",
					"description": "扩展推理（约 32k token）"
				},
				"max": {
					"label": "最大",
					"description": "模型支持的最大推理量"
				}
			}
		},
		"hideThinkingBlock": {
			"group": "思考",
			"label": "隐藏思考块",
			"description": "在助手回复中隐藏思考块"
		},
		"expandThinkingBlocks": {
			"group": "思考",
			"label": "展开思考块",
			"description": "回合结束后保持已完成的思考块展开，而不是折叠"
		},
		"proseOnlyThinking": {
			"group": "思考",
			"label": "仅正文思考",
			"description": "在思考摘要中省略代码块，并用省略号替代"
		},
		"omitThinking": {
			"group": "思考",
			"label": "省略思考摘要",
			"description": "指示上游提供商在响应中完全省略思考摘要（在支持的情况下）"
		},
		"externalThinking": {
			"group": "思考",
			"label": "外部思考",
			"description": "私有便签本，不向用户显示。会禁用受支持的 GPT、Claude 与 Gemini 推理",
			"warning": "风险自负：已有提供商将此请求形态标记为滥用，最高可能触发账号级处罚"
		},
		"model.loopGuard.enabled": {
			"group": "思考",
			"label": "循环防护",
			"description": "为模型推理和正文启用自动流循环检测"
		},
		"model.loopGuard.checkAssistantContent": {
			"group": "思考",
			"label": "循环防护扫描正文",
			"description": "除思考日志外，也对助手正文消息应用循环防护"
		},
		"model.loopGuard.toolCallReminder": {
			"group": "思考",
			"label": "循环防护工具调用提醒",
			"description": "当 Gemini 推理流连续输出许多规划标题却未调用工具时，中断它并注入提醒以发起工具调用（需启用循环防护）"
		},
		"model.toolCallLoopGuard.enabled": {
			"group": "思考",
			"label": "工具调用循环防护",
			"description": "跨回合检测重复的工具调用模式并注入纠偏引导"
		},
		"model.toolCallLoopGuard.threshold": {
			"group": "思考",
			"label": "工具调用循环阈值",
			"description": "注入纠偏引导前所需的连续重复工具调用模式次数"
		},
		"model.toolCallLoopGuard.exemptTools": {
			"group": "思考",
			"label": "工具调用循环豁免工具",
			"description": "工具名称（包括通过 bash 作为命令运行的工具，例如 mcp__peers_wait），可连续重复而不触发跨回合循环防护"
		},
		"inlineToolDescriptors": {
			"group": "提示词",
			"label": "内联工具描述符",
			"description": "在系统提示词中渲染完整工具描述符，并从提供商工具 schema 中剥离顶层/嵌套描述，使描述文本只发送一次。自动 = 对 Gemini 模型启用，其他情况禁用",
			"options": {
				"auto": {
					"label": "自动",
					"description": "对 Gemini 模型内联描述符；其他情况保留在工具 schema 中"
				},
				"on": {
					"label": "开启",
					"description": "始终在系统提示词中内联描述符"
				},
				"off": {
					"label": "关闭",
					"description": "仅在提供商工具 schema 中保留描述符"
				}
			}
		},
		"includeModelInPrompt": {
			"group": "提示词",
			"label": "在提示词中包含模型",
			"description": "在系统提示词中显示当前模型标识，让代理知道自己用的是哪个模型"
		},
		"includeWorkspaceTree": {
			"group": "提示词",
			"label": "包含工作区目录树",
			"description": "在系统提示词中渲染工作区目录树。警告：当文件被修改时，这可能使跨会话的提示词缓存失效。"
		},
		"encourageEdits": {
			"group": "提示词",
			"label": "鼓励编辑",
			"description": "要求文件编辑必须使用 edit 工具，禁止 sed/perl/python 编辑"
		},
		"skillful": {
			"group": "提示词",
			"label": "在提示词中列出技能",
			"description": "在系统提示词中列出可用技能；禁用可节省上下文，并可用 /skillful 按会话切换"
		},
		"personality": {
			"group": "提示词",
			"label": "个性",
			"description": "渲染到系统提示词个性块中的沟通风格",
			"options": {
				"default": {
					"label": "默认",
					"description": "简洁、以证据为先的工程师；密集、面向行动的回复"
				},
				"friendly": {
					"label": "友好",
					"description": "温暖、鼓励性的协作者，注重推进与士气"
				},
				"pragmatic": {
					"label": "务实",
					"description": "直接、高效的工程师，注重清晰与严谨"
				},
				"none": {
					"label": "无",
					"description": "完全省略个性块"
				}
			}
		},
		"temperature": {
			"group": "采样",
			"label": "温度",
			"description": "采样温度（0 = 确定性，1 = 创造性，-1 = 提供商默认值）",
			"options": {
				"0": {
					"label": "0",
					"description": "确定性"
				},
				"1": {
					"label": "1",
					"description": "最大多样性"
				},
				"-1": {
					"label": "默认",
					"description": "使用提供商默认值"
				},
				"0.2": {
					"label": "0.2",
					"description": "专注"
				},
				"0.5": {
					"label": "0.5",
					"description": "均衡"
				},
				"0.7": {
					"label": "0.7",
					"description": "有创造性"
				}
			}
		},
		"topP": {
			"group": "采样",
			"label": "Top P",
			"description": "核采样截断值（0-1，-1 = 提供商默认值）",
			"options": {
				"1": {
					"label": "1",
					"description": "不做核采样过滤"
				},
				"-1": {
					"label": "默认",
					"description": "使用提供商默认值"
				},
				"0.1": {
					"label": "0.1",
					"description": "高度专注"
				},
				"0.3": {
					"label": "0.3",
					"description": "专注"
				},
				"0.5": {
					"label": "0.5",
					"description": "均衡"
				},
				"0.9": {
					"label": "0.9",
					"description": "宽泛"
				}
			}
		},
		"topK": {
			"group": "采样",
			"label": "Top K",
			"description": "从概率最高的 K 个 token 中采样（-1 = 提供商默认值）",
			"options": {
				"1": {
					"label": "1",
					"description": "贪心取概率最高的 token"
				},
				"20": {
					"label": "20",
					"description": "专注"
				},
				"40": {
					"label": "40",
					"description": "均衡"
				},
				"100": {
					"label": "100",
					"description": "宽泛"
				},
				"-1": {
					"label": "默认",
					"description": "使用提供商默认值"
				}
			}
		},
		"minP": {
			"group": "采样",
			"label": "Min P",
			"description": "最小概率阈值（0-1，-1 = 提供商默认值）",
			"options": {
				"-1": {
					"label": "默认",
					"description": "使用提供商默认值"
				},
				"0.01": {
					"label": "0.01",
					"description": "非常宽松"
				},
				"0.05": {
					"label": "0.05",
					"description": "均衡"
				},
				"0.1": {
					"label": "0.1",
					"description": "严格"
				}
			}
		},
		"presencePenalty": {
			"group": "采样",
			"label": "存在惩罚",
			"description": "对引入已出现过的 token 施加惩罚（-1 = 提供商默认值）",
			"options": {
				"0": {
					"label": "0",
					"description": "无惩罚"
				},
				"1": {
					"label": "1",
					"description": "鼓励新颖"
				},
				"2": {
					"label": "2",
					"description": "强烈鼓励新颖"
				},
				"-1": {
					"label": "默认",
					"description": "使用提供商默认值"
				},
				"0.5": {
					"label": "0.5",
					"description": "轻微鼓励新颖"
				}
			}
		},
		"repetitionPenalty": {
			"group": "采样",
			"label": "重复惩罚",
			"description": "对重复 token 施加惩罚（-1 = 提供商默认值）",
			"options": {
				"1": {
					"label": "1",
					"description": "无惩罚"
				},
				"-1": {
					"label": "默认",
					"description": "使用提供商默认值"
				},
				"0.8": {
					"label": "0.8",
					"description": "允许重复"
				},
				"1.1": {
					"label": "1.1",
					"description": "轻微惩罚"
				},
				"1.2": {
					"label": "1.2",
					"description": "均衡"
				},
				"1.5": {
					"label": "1.5",
					"description": "强惩罚"
				}
			}
		},
		"textVerbosity": {
			"group": "采样",
			"label": "文本详细度",
			"description": "OpenAI Responses 与 Codex 的响应详细度（low、medium 或 high）",
			"options": {
				"low": {
					"label": "低",
					"description": "偏好简洁回复（默认）"
				},
				"medium": {
					"label": "中",
					"description": "平衡简洁与细节"
				},
				"high": {
					"label": "高",
					"description": "偏好详细回复"
				}
			}
		},
		"tier.openai": {
			"group": "采样",
			"label": "服务层级 — OpenAI",
			"description": "OpenAI / OpenAI-Codex 请求以及经 OpenRouter 路由的 OpenAI 系列模型的处理层级（none = 省略）。以 `service_tier` 发送。",
			"options": {
				"none": {
					"label": "无",
					"description": "省略 service_tier（标准处理）"
				},
				"auto": {
					"label": "自动",
					"description": "由提供商选择默认层级"
				},
				"default": {
					"label": "默认",
					"description": "标准优先级处理"
				},
				"flex": {
					"label": "Flex",
					"description": "可用时成本更低、延迟更高"
				},
				"scale": {
					"label": "Scale",
					"description": "可用时使用 Scale Tier 额度"
				},
				"priority": {
					"label": "优先",
					"description": "更快、成本更高（高级请求）"
				},
				"ultrafast": {
					"label": "极速",
					"description": "最低延迟服务；需 OpenAI API 预览访问，或支持该能力的 Codex 与中继模型"
				}
			}
		},
		"tier.anthropic": {
			"group": "采样",
			"label": "服务层级 — Anthropic",
			"description": "Claude 请求的处理层级。`priority` 会在受支持的直连 Anthropic 模型上启用快速模式（`speed: \"fast\"`）；在 Bedrock/Vertex Claude 以及经 OpenRouter 时会被忽略。",
			"options": {
				"none": {
					"label": "无",
					"description": "标准处理"
				},
				"priority": {
					"label": "优先",
					"description": "在受支持的直连 Claude 模型上启用快速模式（`speed: \"fast\"`）；在 Bedrock/Vertex 上被忽略"
				}
			}
		},
		"tier.google": {
			"group": "采样",
			"label": "服务层级 — Google",
			"description": "Gemini（Google AI Studio + Vertex）请求以及经 OpenRouter 路由的 Google 系列模型的处理层级（none = 省略）。以顶层 `serviceTier` 字段发送。",
			"options": {
				"none": {
					"label": "无",
					"description": "标准处理"
				},
				"flex": {
					"label": "Flex",
					"description": "成本更低、延迟更高（Gemini API + Vertex）"
				},
				"priority": {
					"label": "优先",
					"description": "更快、可靠性更高（Gemini API + Vertex）"
				}
			}
		},
		"tier.devin": {
			"group": "采样",
			"label": "服务层级 — Devin",
			"description": "Devin 请求的处理层级。`priority` 会在模型具备快速通道（`-fast`、`-priority`、`-lightning` 线路 id）时使用它；与在 Devin 模型上执行 `/fast` 是同一个开关。",
			"options": {
				"none": {
					"label": "无",
					"description": "标准通道"
				},
				"priority": {
					"label": "优先",
					"description": "在模型具备快速通道（`-fast`/`-priority`/`-lightning`）时使用它们"
				}
			}
		},
		"tier.subagent": {
			"group": "采样",
			"label": "服务层级 — 子代理",
			"description": "为派生的 task/eval 子代理设置服务层级。继承 = 与主代理按系列实时层级保持一致（跟随 /fast）；选择某个值则将其应用于子代理模型所属的系列。",
			"options": {
				"inherit": {
					"label": "继承",
					"description": "与主代理按系列实时层级保持一致"
				},
				"none": {
					"label": "无",
					"description": "标准处理"
				},
				"auto": {
					"label": "自动",
					"description": "提供商默认层级选择（OpenAI 系列）"
				},
				"default": {
					"label": "默认",
					"description": "标准优先级处理（OpenAI 系列）"
				},
				"flex": {
					"label": "Flex",
					"description": "弹性容量层级（OpenAI/Google 系列）"
				},
				"scale": {
					"label": "Scale",
					"description": "Scale Tier 额度（OpenAI 系列）"
				},
				"priority": {
					"label": "优先",
					"description": "在派生模型所有受支持的系列上使用优先"
				},
				"ultrafast": {
					"label": "极速",
					"description": "极速服务（OpenAI 系列，如可用）"
				}
			}
		},
		"tier.advisor": {
			"group": "采样",
			"label": "服务层级 — 顾问",
			"description": "为顾问模型设置服务层级。无 = 标准处理；继承 = 与主代理按系列实时层级保持一致；选择某个值则将其应用于顾问模型所属的系列。",
			"options": {
				"inherit": {
					"label": "继承",
					"description": "与主代理按系列实时层级保持一致"
				},
				"none": {
					"label": "无",
					"description": "标准处理"
				},
				"auto": {
					"label": "自动",
					"description": "提供商默认层级选择（OpenAI 系列）"
				},
				"default": {
					"label": "默认",
					"description": "标准优先级处理（OpenAI 系列）"
				},
				"flex": {
					"label": "Flex",
					"description": "弹性容量层级（OpenAI/Google 系列）"
				},
				"scale": {
					"label": "Scale",
					"description": "Scale Tier 额度（OpenAI 系列）"
				},
				"priority": {
					"label": "优先",
					"description": "在该模型所有受支持的系列上使用优先"
				},
				"ultrafast": {
					"label": "极速",
					"description": "极速服务（OpenAI 系列，如可用）"
				}
			}
		},
		"retry.maxRetries": {
			"group": "重试与回退",
			"label": "重试次数",
			"description": "API 出错时的最大重试次数",
			"options": {
				"1": {
					"label": "1 次重试"
				},
				"2": {
					"label": "2 次重试"
				},
				"3": {
					"label": "3 次重试"
				},
				"5": {
					"label": "5 次重试"
				},
				"10": {
					"label": "10 次重试"
				}
			}
		},
		"retry.maxDelayMs": {
			"group": "重试与回退",
			"label": "最大重试延迟",
			"description": "两次重试之间的最长等待时间（毫秒）。当重试需要等待更久，且没有凭据或模型回退成功时，请求会快速失败而不是休眠（例如 Anthropic 3 小时的限流窗口）。0 表示取消该上限。"
		},
		"retry.waitForUsageReset": {
			"group": "重试与回退",
			"label": "等待用量重置",
			"description": "retry.maxDelayMs 范围内的用量限制等待本就允许。启用此项后，当提供商报告重置时间（例如 5 小时或每周配额窗口）时，也会等待超过该上限。等待可中止（󱊷），但也会占用子代理，因此无人值守运行时建议关闭。"
		},
		"retry.modelFallback": {
			"group": "重试与回退",
			"label": "重试模型回退",
			"description": "允许重试恢复在提供商出错后切换到 retry.fallbackChains 中的模型。与自动提升上下文无关"
		},
		"retry.fallbackOn": {
			"group": "重试与回退",
			"label": "回退触发条件",
			"description": "哪些失败的请求可以切换到已配置的回退模型",
			"options": {
				"any": {
					"label": "任何错误",
					"description": "任何提供商错误都可以切换模型"
				},
				"usage-limit": {
					"label": "仅用量限制",
					"description": "仅在用量限制时切换；其他错误在同一模型上重试，然后再报出"
				},
				"except-usage-limit": {
					"label": "除用量限制外全部",
					"description": "用量限制时等待其结束或报出；其他错误时切换"
				}
			}
		},
		"retry.rateLimitWalksChain": {
			"group": "重试与回退",
			"label": "限流时遍历回退链",
			"description": "遇到限流时，如果某回合的思考由失败的模型签名，则不要为该回合保留 retry.fallbackChains 的遍历。关闭（默认）时，此类回合会持续重试被限流的模型，直到用完 retry.maxRetries 才进入回退链。"
		},
		"retry.usageAwareFallback": {
			"group": "重试与回退",
			"label": "用量感知回退",
			"description": "使用可靠的编码套餐配额报告，在触发硬性用量限制之前优先选择同提供商账号，其次选择已配置的回退模型。普通的已配置 API 密钥不在此列。"
		},
		"retry.usageReservePct": {
			"group": "重试与回退",
			"label": "预留余量",
			"description": "当剩余百分比低于该值时，将编码套餐模型视为接近上限。未知或未映射的用量会保留主模型。",
			"options": {
				"5": {
					"label": "5%",
					"description": "仅在几乎耗尽时才采取行动"
				},
				"10": {
					"label": "10%",
					"description": "均衡的安全余量"
				},
				"15": {
					"label": "15%",
					"description": "保守"
				},
				"20": {
					"label": "20%",
					"description": "提前保护"
				},
				"25": {
					"label": "25%",
					"description": "非常保守"
				}
			}
		},
		"retry.usageReservePolicy": {
			"group": "重试与回退",
			"label": "预留策略",
			"description": "当所有同提供商编码套餐账号都处于预留余量之内时该怎么做。",
			"options": {
				"confirm": {
					"label": "交互式确认",
					"description": "交互式会话在确认之前保持使用主模型；后台代理自动回退"
				},
				"auto": {
					"label": "自动回退",
					"description": "始终选择下一个符合条件的已配置回退"
				},
				"fail-closed": {
					"label": "失败关闭",
					"description": "不消耗预留配额，也不选择回退"
				}
			}
		},
		"retry.fallbackChains": {
			"group": "重试与回退",
			"label": "重试回退链",
			"description": "JSON 对象，将模型角色、模型选择器（\"provider/model-id\"）或提供商通配符（\"provider/*\"）映射到有序的回退选择器，例如 {\"default\":[\"openai/gpt-4o-mini\"],\"google/*\":[\"google-vertex/*\"]}。模型导向的键在该模型/提供商处于活动状态时生效，与角色无关；\"provider/*\" 条目保留失败模型的 id 并替换提供商。带 id 前缀的通配符（\"openrouter/google/*\"）会为失败模型的裸 id 重新加前缀（google/gemini-x -> openrouter/google/gemini-x），作为键时只匹配该前缀下该提供商的 id。回退条目可以携带显式的思考后缀（\"provider/model:low\"、\":high\"、\":max\"、\":off\"）；裸条目继承失败回合的思考力度，而 \"provider/*\" 条目始终继承。"
		},
		"retry.fallbackRevertPolicy": {
			"group": "重试与回退",
			"label": "回退恢复策略",
			"description": "回退之后何时返回主模型",
			"options": {
				"cooldown-expiry": {
					"label": "冷却结束",
					"description": "抑制窗口结束后返回主模型"
				},
				"never": {
					"label": "从不",
					"description": "保持在回退模型上，直到手动更改"
				}
			}
		},
		"providers.anthropic.serverSideFallback": {
			"group": "重试与回退",
			"label": "Anthropic 服务端回退（Fable 5）",
			"description": "当 Claude Fable 5 / Mythos 5 请求被 Anthropic 的安全分类器拦截时，在服务端改用 Claude Opus 5 重试（Anthropic `server-side-fallback-2026-06-01` beta）。需主动启用——保持关闭会为所有请求保留回退前的行为。"
		},
		"providers.ollama-cloud.maxConcurrency": {
			"group": "服务",
			"label": "Ollama Cloud 最大并发",
			"description": "每个进程最多同时运行的 Ollama Cloud 子代理数量；0 表示不设该提供商专属限制"
		},
		"providers.webSearchTimeoutSeconds": {
			"group": "服务",
			"label": "网页搜索超时",
			"description": "每个提供商搜索传输的硬性超时（秒），超过后 web_search 会前进到下一个回退（最大 300）",
			"options": {
				"30": {
					"label": "30 秒"
				},
				"60": {
					"label": "1 分钟"
				},
				"120": {
					"label": "2 分钟"
				},
				"180": {
					"label": "3 分钟"
				},
				"300": {
					"label": "5 分钟"
				}
			}
		},
		"providers.fireworksTier": {
			"group": "Fireworks",
			"label": "Fireworks 层级",
			"description": "Fireworks 请求的服务路径。优先会发送 `service_tier: \"priority\"`，在高峰流量时以更高价格换取更高可靠性；标准则省略它。Fast（`-fast`）模型忽略此项——Fast 有自己的服务路径。",
			"options": {
				"standard": {
					"label": "标准",
					"description": "默认服务路径（不发送 service_tier）"
				},
				"priority": {
					"label": "优先",
					"description": "优先服务路径：可靠性更高，按 token 计费更贵"
				}
			}
		},
		"providers.tinyModelDevice": {
			"group": "小型模型",
			"label": "微型模型设备",
			"description": "本地微型模型（标题 + 记忆）的推理后端：ONNX 执行提供程序，或用 `mlx` 在 Apple 芯片上下载 MLX 权重并通过 mlx-lm 运行。默认使用仅 CPU 的 ONNX。环境变量 PI_TINY_DEVICE 会覆盖此项。",
			"options": {
				"default": {
					"label": "默认",
					"description": "仅 CPU 推理"
				},
				"gpu": {
					"label": "GPU",
					"description": "加速提供程序（WebGPU/Metal、CUDA 或 DirectML）"
				},
				"cpu": {
					"label": "CPU",
					"description": "仅 CPU 推理"
				},
				"mlx": {
					"label": "MLX",
					"description": "通过 mlx-lm 使用 Apple 芯片 GPU（Python 子进程；macOS arm64）"
				},
				"metal": {
					"label": "Metal",
					"description": "MLX 的别名"
				},
				"webgpu": {
					"label": "WebGPU",
					"description": "WebGPU/Metal 后端"
				},
				"cuda": {
					"label": "CUDA",
					"description": "NVIDIA CUDA（Linux x64）"
				},
				"dml": {
					"label": "DirectML",
					"description": "DirectML 后端（Windows）"
				},
				"coreml": {
					"label": "CoreML",
					"description": "Apple CoreML（需主动启用；可能加载失败）"
				},
				"auto": {
					"label": "自动",
					"description": "让 ONNX Runtime 选择提供程序"
				},
				"wasm": {
					"label": "WASM",
					"description": "WebAssembly 后端"
				},
				"webnn": {
					"label": "WebNN",
					"description": "WebNN 后端"
				},
				"webnn-gpu": {
					"label": "WebNN GPU",
					"description": "WebNN GPU 设备"
				},
				"webnn-cpu": {
					"label": "WebNN CPU",
					"description": "WebNN CPU 设备"
				},
				"webnn-npu": {
					"label": "WebNN NPU",
					"description": "WebNN NPU 设备"
				}
			}
		},
		"providers.tinyModelDtype": {
			"group": "小型模型",
			"label": "微型模型精度",
			"description": "本地微型模型的 ONNX 量化/精度。默认使用各模型随附的 dtype（q4）；较低精度更快，较高精度更忠实。MLX 后端会忽略此项（其仓库已预量化为 4 位）。环境变量 PI_TINY_DTYPE 会覆盖此项。",
			"options": {
				"default": {
					"label": "默认",
					"description": "各模型随附的 dtype（当前为 q4）"
				},
				"q4": {
					"label": "q4",
					"description": "4 位权重；最小最快"
				},
				"q4f16": {
					"label": "q4f16",
					"description": "4 位权重 + fp16 激活"
				},
				"q8": {
					"label": "q8",
					"description": "8 位量化"
				},
				"fp16": {
					"label": "fp16",
					"description": "16 位浮点；更忠实、体积更大"
				},
				"fp32": {
					"label": "fp32",
					"description": "全精度；最大最慢"
				},
				"int8": {
					"label": "int8",
					"description": "有符号 8 位整数"
				},
				"uint8": {
					"label": "uint8",
					"description": "无符号 8 位整数"
				},
				"bnb4": {
					"label": "bnb4",
					"description": "bitsandbytes 4 位"
				},
				"q2": {
					"label": "q2",
					"description": "2 位权重"
				},
				"q2f16": {
					"label": "q2f16",
					"description": "2 位权重 + fp16 激活"
				},
				"q1": {
					"label": "q1",
					"description": "1 位权重"
				},
				"q1f16": {
					"label": "q1f16",
					"description": "1 位权重 + fp16 激活"
				},
				"auto": {
					"label": "自动",
					"description": "让 transformers.js 按设备选择"
				}
			}
		},
		"providers.autoThinkingMaxEffort": {
			"group": "思考",
			"label": "自动思考上限",
			"description": "`auto` 分类器可以解析到的最高思考力度。`xhigh` 让分类器最高只到顶层的下一级，因此只有显式 `ultrathink` 才能达到 `max`；`max` 允许分类器判定为特殊的回合在支持该层级的模型上按最高层级计费。",
			"options": {
				"xhigh": {
					"label": "xhigh",
					"description": "分类器止于 xhigh（默认）"
				},
				"max": {
					"label": "max",
					"description": "分类器可在模型支持时解析到 max"
				}
			}
		},
		"features.unexpectedStopDetection": {
			"group": "代理",
			"label": "意外停止",
			"description": "当助手在没有可见消息的情况下停止时自动恢复。智能 还会用小模型对纯文本停止进行分类。",
			"options": {
				"none": {
					"label": "无",
					"description": "禁用"
				},
				"mechanical": {
					"label": "机械式",
					"description": "在没有任何可见助手消息时重试停止；工具调用被排除（默认）"
				},
				"smart": {
					"label": "智能",
					"description": "机械式 + 用小模型对纯文本停止进行分类"
				}
			}
		},
		"providers.kimiApiFormat": {
			"group": "协议",
			"label": "Kimi API 格式",
			"description": "Kimi Code 提供商的 API 格式（自动 会跟随实时模型元数据）",
			"options": {
				"auto": {
					"label": "自动",
					"description": "使用模型服务端声明的协议"
				},
				"openai": {
					"label": "OpenAI",
					"description": "api.kimi.com"
				},
				"anthropic": {
					"label": "Anthropic",
					"description": "api.moonshot.ai"
				}
			}
		},
		"providers.openaiWebsockets": {
			"group": "协议",
			"label": "OpenAI Codex WebSockets",
			"description": "仅适用于 OpenAI Codex 模型的 WebSocket 策略",
			"options": {
				"auto": {
					"label": "自动",
					"description": "使用 Codex 模型默认值"
				},
				"off": {
					"label": "关闭",
					"description": "为 OpenAI Codex 模型禁用 WebSocket"
				},
				"on": {
					"label": "开启",
					"description": "强制 OpenAI Codex 模型使用 WebSocket"
				}
			}
		},
		"providers.openaiResponsesWebsockets": {
			"group": "协议",
			"label": "OpenAI Responses WebSockets",
			"description": "为目录支持的标准化 Responses 模型启用；模型或请求中设为 false 即禁用"
		},
		"providers.openaiLiveSteering": {
			"group": "协议",
			"label": "OpenAI 实时引导",
			"description": "在 GPT-6 响应流式输出期间输入的消息会经 Codex WebSocket 直接送入该响应，而无需等到下一个工具边界"
		},
		"providers.muse-code.storeResponses": {
			"group": "协议",
			"label": "Muse Code 存储响应",
			"description": "将 Muse Code 结果存储在 Meta 的服务器上，使连接中断的轮次可被恢复而非重跑。存储的运行会在 Meta 一侧保留提示词和输出。"
		},
		"providers.openai-codex.daybreak": {
			"group": "协议",
			"label": "Codex Daybreak Blue",
			"description": "为符合条件的 ChatGPT 账号自动申请 Daybreak Blue 网络访问计划。OpenAI 可能使用 Daybreak Blue 会话中的内容改进其模型。不涵盖专用的 Daybreak Blue 模型（gpt-daybreak-blue-*），这些模型仍可能以 Daybreak 会话运行。"
		},
		"providers.cacheRetention": {
			"group": "协议",
			"label": "提示词缓存保留",
			"description": "转发给支持该功能的提供商的提示词缓存保留策略（Anthropic、Bedrock、OpenRouter、OpenAI）",
			"options": {
				"auto": {
					"label": "自动",
					"description": "提供商默认值 — Anthropic OAuth 订阅会话默认 1 小时，API 密钥使用 5 分钟；PI_CACHE_RETENTION 仍然生效"
				},
				"short": {
					"label": "短（5 分钟）",
					"description": "最省钱的缓存写入；配合缓存预热可在空闲时让短缓存条目保持存活"
				},
				"long": {
					"label": "长（1 小时以上）",
					"description": "在支持的地方使用更长的 TTL（Anthropic/Bedrock 1 小时，OpenAI GPT-5.6+ Responses 12 小时）；写入更贵，仅在活跃运行期间预热"
				},
				"none": {
					"label": "关闭",
					"description": "禁用提示词缓存和缓存亲和路由"
				}
			}
		},
		"providers.cacheWarming": {
			"group": "协议",
			"label": "缓存预热",
			"description": "在最近一次请求的提示词缓存条目过期前不久刷新它（Anthropic 使用 max_tokens 0 预热，否则重放一个 token）",
			"options": {
				"off": {
					"label": "关闭",
					"description": "禁用缓存预热"
				},
				"streaming": {
					"label": "流式",
					"description": "在长时间工具执行期间保护昂贵的提示词前缀；代理稳定后停止"
				},
				"idle": {
					"label": "空闲",
					"description": "运行之间也刷新 5 分钟缓存条目，只要预期节省仍高于成本下限"
				}
			}
		},
		"providers.cacheWarmingStrategy": {
			"group": "协议",
			"label": "缓存预热策略",
			"description": "当刷新不再划算时如何衔接长时间工具调用：在缓存过期前压缩历史，或任其过期",
			"options": {
				"auto": {
					"label": "自动",
					"description": "在刷新花费仍低于更便宜的买断成本时持续刷新，之后压缩大型提示词或让缓存条目过期"
				},
				"keepalive": {
					"label": "保活",
					"description": "从不压缩；持续刷新直到不再划算"
				},
				"compact": {
					"label": "压缩",
					"description": "提示词一旦达到桥接压缩阈值，就在首次决策时压缩"
				}
			}
		},
		"providers.cacheWarmingCompactPercent": {
			"group": "协议",
			"label": "缓存桥接压缩百分比",
			"description": "提示词需达到上下文窗口的该比例，长时间工具调用才可用压缩来衔接；本项与 token 上限取较低者",
			"options": {
				"40": {
					"label": "40%"
				},
				"50": {
					"label": "50%"
				},
				"60": {
					"label": "60%"
				},
				"70": {
					"label": "70%"
				},
				"80": {
					"label": "80%"
				}
			}
		},
		"providers.cacheWarmingCompactTokens": {
			"group": "协议",
			"label": "缓存桥接压缩 Token 数",
			"description": "提示词 token 数达到该值后，长时间工具调用才可用压缩来衔接；本项与窗口百分比取较低者",
			"options": {
				"50000": {
					"label": "50K Token"
				},
				"100000": {
					"label": "100K Token"
				},
				"150000": {
					"label": "150K Token"
				},
				"200000": {
					"label": "200K Token"
				},
				"300000": {
					"label": "300K Token"
				}
			}
		},
		"providers.streamFirstEventTimeoutSeconds": {
			"group": "超时",
			"label": "流式首事件超时",
			"description": "等待模型流式输出首个事件的秒数；-1 使用提供商/环境默认值，0 禁用看门狗",
			"options": {
				"0": {
					"label": "关闭",
					"description": "禁用首事件超时"
				},
				"300": {
					"label": "5 分钟"
				},
				"600": {
					"label": "10 分钟"
				},
				"1800": {
					"label": "30 分钟"
				},
				"-1": {
					"label": "自动",
					"description": "使用提供商默认值和 PI_* 超时环境变量"
				}
			}
		},
		"providers.streamIdleTimeoutSeconds": {
			"group": "超时",
			"label": "流式空闲超时",
			"description": "模型流在事件之间允许静默的秒数；-1 使用提供商/环境默认值，0 禁用看门狗",
			"options": {
				"0": {
					"label": "关闭",
					"description": "禁用空闲超时"
				},
				"300": {
					"label": "5 分钟"
				},
				"600": {
					"label": "10 分钟"
				},
				"1800": {
					"label": "30 分钟"
				},
				"-1": {
					"label": "自动",
					"description": "使用提供商默认值和 PI_* 超时环境变量"
				}
			}
		},
		"providers.openrouterVariant": {
			"group": "协议",
			"label": "OpenRouter 路由",
			"description": "追加到 OpenRouter 模型 ID 后的默认路由变体后缀（若选择器中已指定变体则被覆盖）",
			"options": {
				"default": {
					"label": "默认",
					"description": "无后缀；使用 OpenRouter 的默认路由"
				},
				"nitro": {
					"label": ":nitro",
					"description": "优先考虑吞吐量/最低延迟"
				},
				"floor": {
					"label": ":floor",
					"description": "优先使用最便宜的可用提供商"
				},
				"online": {
					"label": ":online",
					"description": "启用 OpenRouter 的网页搜索插件"
				},
				"exacto": {
					"label": ":exacto",
					"description": "精选的高质量提供商（仅部分模型有定义）"
				}
			}
		},
		"providers.fetch": {
			"group": "服务",
			"label": "抓取提供商",
			"description": "fetch/read URL 工具的读取器后端优先级",
			"options": {
				"auto": {
					"label": "自动",
					"description": "优先级：local > parallel > firecrawl > jina"
				},
				"local": {
					"label": "本地",
					"description": "进程内读取引擎（始终可用）"
				},
				"parallel": {
					"label": "Parallel",
					"description": "需要 PARALLEL_API_KEY"
				},
				"firecrawl": {
					"label": "Firecrawl",
					"description": "需要 FIRECRAWL_API_KEY"
				},
				"jina": {
					"label": "Jina",
					"description": "使用 r.jina.ai 读取器（JINA_API_KEY 可选）"
				}
			}
		},
		"providers.webKeyless": {
			"group": "服务",
			"label": "免密钥网络服务",
			"description": "允许网页搜索和 URL 读取使用无需你凭据的第三方服务：免密钥的 Parallel、Exa、Firecrawl、Keenable 和 Perplexity、Jina 读取器，以及抓取式引擎（Startpage、DuckDuckGo、Ecosia、Google、Mojeek、Hacker News）。关闭时仅运行你配置的服务。"
		},
		"codexResets.autoRedeem5h": {
			"group": "服务",
			"label": "Codex 自动兑换已保存的重置（5 小时）",
			"description": "在仅有 5 小时的阻塞上、以及最完整聊天窗口为 5 小时的到期额度上消耗已保存的 Codex 重置。unset 会在消耗前询问且绝不无提示消耗；yes 不询问直接消耗；no 从不消耗。",
			"options": {
				"unset": {
					"label": "未设置",
					"description": "消耗前询问；绝不无提示消耗。"
				},
				"yes": {
					"label": "是",
					"description": "不询问直接消耗符合条件的已保存重置。"
				},
				"no": {
					"label": "否",
					"description": "绝不为该窗口消耗已保存的重置。"
				}
			}
		},
		"codexResets.autoRedeemWeekly": {
			"group": "服务",
			"label": "Codex 自动兑换已保存的重置（每周）",
			"description": "在每周阻塞上、以及最完整聊天窗口为每周的到期额度上消耗已保存的 Codex 重置。若某阻塞仅从短暂的 429 等待得知，则需两个 Codex 窗口都满足。unset 会在消耗前询问且绝不无提示消耗；yes 不询问直接消耗；no 从不消耗。",
			"options": {
				"unset": {
					"label": "未设置",
					"description": "消耗前询问；绝不无提示消耗。"
				},
				"yes": {
					"label": "是",
					"description": "不询问直接消耗符合条件的已保存重置。"
				},
				"no": {
					"label": "否",
					"description": "绝不为该窗口消耗已保存的重置。"
				}
			}
		},
		"codexResets.minBlockedMinutes": {
			"group": "服务",
			"label": "Codex 自动兑换最小阻塞时长",
			"description": "仅当自然解阻——已耗尽的 5 小时/每周窗口中最晚的重置——距今至少这么多分钟时才自动兑换（不要为节省短暂等待而消耗稀缺额度）。调高它（例如 360）可忽略仅有 5 小时的阻塞。"
		},
		"codexResets.keepCredits": {
			"group": "服务",
			"label": "Codex 自动兑换保留数",
			"description": "绝不自动消耗到低于这么多已保存重置（0 = 最后一个额度也可被自动消耗）。即将到期的额度不受此限制——保留一个会到期的额度什么也留不住。"
		},
		"codexResets.salvageHorizonHours": {
			"group": "服务",
			"label": "Codex 重置抢救窗口",
			"description": "启用自动兑换后，当任一聊天窗口有可观用量时，在到期前这么多小时内消耗已保存的 Codex 重置。0 禁用提前抢救；5 分钟内到期的额度仍会被尝试，不论用量如何。"
		},
		"codexResets.expirySalvage": {
			"group": "服务",
			"label": "Codex 重置到期抢救",
			"description": "消耗即将到期的已保存 Codex 重置，即使没有聊天窗口被耗尽（一次完整重置会放弃剩余的每周余量并重新开始该窗口）。关闭：自动兑换只会恢复已耗尽且被阻塞的账号，到期额度任其失效，包括 5 分钟的最后机会。"
		},
		"claudeResets.autoRedeem5h": {
			"group": "服务",
			"label": "Claude 自动兑换已保存的重置（5 小时）",
			"description": "在仅有 5 小时的阻塞上、以及最完整受覆盖限额为 5 小时的到期授予上消耗 Claude Cedar 或 Juniper 重置。unset 会在消耗前询问且绝不无提示消耗；yes 不询问直接消耗；no 从不消耗。",
			"options": {
				"unset": {
					"label": "未设置",
					"description": "消耗前询问；绝不无提示消耗。"
				},
				"yes": {
					"label": "是",
					"description": "不询问直接消耗符合条件的已保存重置。"
				},
				"no": {
					"label": "否",
					"description": "绝不为该窗口消耗已保存的重置。"
				}
			}
		},
		"claudeResets.autoRedeemWeekly": {
			"group": "服务",
			"label": "Claude 自动兑换已保存的重置（每周）",
			"description": "在每周或模型范围的阻塞上、以及最完整受覆盖限额为每周的到期授予上消耗 Claude Cedar 重置。unset 会在消耗前询问且绝不无提示消耗；yes 不询问直接消耗；no 从不消耗。",
			"options": {
				"unset": {
					"label": "未设置",
					"description": "消耗前询问；绝不无提示消耗。"
				},
				"yes": {
					"label": "是",
					"description": "不询问直接消耗符合条件的已保存重置。"
				},
				"no": {
					"label": "否",
					"description": "绝不为该窗口消耗已保存的重置。"
				}
			}
		},
		"claudeResets.autoRedeemFable": {
			"group": "服务",
			"label": "Claude 自动兑换 Fable 重置",
			"description": "消耗 Claude Fable 发布重置，它会恢复 Fable 每周用量以及 5 小时窗口。仅由本项设置管辖。unset 会在消耗前询问且绝不无提示消耗；yes 不询问直接消耗；no 从不消耗。",
			"options": {
				"unset": {
					"label": "未设置",
					"description": "消耗前询问；绝不无提示消耗。"
				},
				"yes": {
					"label": "是",
					"description": "不询问直接消耗符合条件的已保存重置。"
				},
				"no": {
					"label": "否",
					"description": "绝不为该窗口消耗已保存的重置。"
				}
			}
		},
		"claudeResets.minBlockedMinutes": {
			"group": "服务",
			"label": "Claude 自动兑换最小阻塞时长",
			"description": "仅当自然解阻——已耗尽的受覆盖窗口中最晚的重置——距今至少这么多分钟时才自动兑换。仅有 5 小时的重置绝不用于每周或模型范围的阻塞。"
		},
		"claudeResets.keepCredits": {
			"group": "服务",
			"label": "Claude 自动兑换保留数",
			"description": "至少保留这么多 Claude 重置作为储备（0 允许最后一个符合条件的重置被自动消耗）。该储备适用于提前抢救，但不适用于 5 分钟内到期的符合条件重置。"
		},
		"claudeResets.salvageHorizonHours": {
			"group": "服务",
			"label": "Claude 重置抢救窗口",
			"description": "启用自动兑换后，在到期前这么多小时内使用服务器选定的 Cedar 重置，只要其覆盖窗口有可观用量。0 禁用提前抢救；5 分钟内到期的符合条件 Cedar 或 Juniper 重置仍会被尝试，不论用量或储备如何。提供商限额要求仍然适用。"
		},
		"provider.appendOnlyContext": {
			"group": "协议",
			"label": "仅追加上下文",
			"description": "缓存系统提示词 + 工具规格并保留仅追加的消息日志，使提供商前缀缓存（DeepSeek、小米/SGLang、Anthropic）以最高命中率生效。对已知的前缀缓存提供商会自动启用。",
			"options": {
				"auto": {
					"label": "自动",
					"description": "对已知的前缀缓存提供商启用（推荐）"
				},
				"on": {
					"label": "开启",
					"description": "始终启用仅追加上下文"
				},
				"off": {
					"label": "关闭",
					"description": "禁用仅追加上下文"
				}
			}
		},
		"advisor.enabled": {
			"group": "顾问",
			"label": "启用顾问",
			"description": "配对一个第二模型（分配给 'advisor' 角色），它会被动审查每一轮并注入笔记。"
		},
		"advisor.syncBacklog": {
			"group": "顾问",
			"label": "顾问同步积压",
			"description": "暂停主代理，直到顾问积压降到阈值以下。数值将等待上限设为 30 秒；strict 会等待所有已排程审查且无挂钟上限。关闭禁用追赶延迟。中止、失败和销毁会释放等待。"
		},
		"advisor.immuneTurns": {
			"group": "顾问",
			"label": "顾问免疫轮数",
			"description": "在顾问的疑点或阻塞造成中断后，将后续疑点作为不中断的旁白路由，持续这么多主轮次。阻塞不受冷却期限制。",
			"options": {
				"0": {
					"label": "0 步",
					"description": "无冷却。"
				},
				"1": {
					"label": "1 步"
				},
				"2": {
					"label": "2 步"
				},
				"3": {
					"label": "3 步",
					"description": "默认。"
				},
				"4": {
					"label": "4 步"
				},
				"5": {
					"label": "5 步"
				}
			}
		},
		"advisor.continueSeverity": {
			"group": "顾问",
			"label": "顾问继续严重级别",
			"description": "代理以最终回答结束后，能唤醒它的顾问笔记的最低严重级别。更低级别的笔记会留在会话记录末尾的卡片中，并在你下次发消息时传给代理。",
			"options": {
				"nit": {
					"label": "小问题",
					"description": "每条笔记都会继续运行。"
				},
				"concern": {
					"label": "疑点",
					"description": "疑点和阻塞会继续运行。默认。"
				},
				"blocker": {
					"label": "阻塞",
					"description": "仅阻塞会继续运行。"
				}
			}
		},
		"advisor.reviewMode": {
			"group": "顾问",
			"label": "顾问审查模式",
			"description": "没有 WATCHDOG.yml 名单时的默认顾问节奏。turn 审查每个主轮次；agent-end 仅在最终产出时审查。",
			"options": {
				"turn": {
					"label": "每轮",
					"description": "审查每次主更新（工具调用轮）。"
				},
				"agent-end": {
					"label": "代理结束",
					"description": "仅在最终产出时审查（每次运行一次）。"
				}
			}
		},
		"advisor.reviewInterval": {
			"group": "顾问",
			"label": "顾问审查间隔",
			"description": "没有 WATCHDOG.yml 名单时的默认顾问节奏：每第 N 次符合条件的主更新审查一次。1 = 每次更新。被跳过的更新会随下一次排程审查一起发送。",
			"options": {
				"1": {
					"label": "每次符合条件的更新",
					"description": "默认。"
				},
				"2": {
					"label": "每 2 次"
				},
				"3": {
					"label": "每 3 次"
				},
				"5": {
					"label": "每 5 次"
				},
				"10": {
					"label": "每 10 次"
				}
			}
		},
		"advisor.maxNotesPerUpdate": {
			"group": "顾问",
			"label": "顾问每次更新最大笔记数",
			"description": "每次顾问提示词更新最多接受的非常规建议笔记数（1–32；UI 提供 1–5 个快捷选项）。阻塞不受限制。",
			"options": {
				"1": {
					"label": "1 条笔记",
					"description": "防刷屏（严格）。"
				},
				"2": {
					"label": "2 条笔记"
				},
				"3": {
					"label": "3 条笔记"
				},
				"4": {
					"label": "4 条笔记",
					"description": "前沿推理模型。默认。"
				},
				"5": {
					"label": "5 条笔记"
				}
			}
		},
		"advisor.evictStaleResults": {
			"group": "顾问",
			"label": "顾问清除过期结果",
			"description": "每次审查前，将顾问在更早审查中的 read/grep/glob 输出替换为简短占位符。最新一次审查会保留。"
		},
		"memory.backend": {
			"group": "通用",
			"label": "记忆后端",
			"description": "关闭、本地摘要管线、Mnemopi SQLite、Hindsight 远程记忆或 Sharpshooter",
			"options": {
				"off": {
					"label": "关闭",
					"description": "不运行任何记忆子系统"
				},
				"local": {
					"label": "本地",
					"description": "本地滚动摘要管线（memory_summary.md）"
				},
				"hindsight": {
					"label": "Hindsight",
					"description": "Vectorize Hindsight 远程记忆服务"
				},
				"mnemopi": {
					"label": "Mnemopi",
					"description": "本地 SQLite 召回/留存后端，支持可选嵌入"
				},
				"sharpshooter": {
					"label": "Sharpshooter",
					"description": "由摩擦触发的项目决策文件（架构/产品/风格），在后台整合"
				}
			}
		},
		"sharpshooter.model": {
			"group": "Sharpshooter",
			"label": "Sharpshooter 模型",
			"description": "用于提取/整合的模型选择器，留空 = smol 角色"
		},
		"mnemopi.dbPath": {
			"group": "Mnemopi",
			"label": "Mnemopi 数据库路径",
			"description": "可选的 SQLite 数据库路径；开头的 ~ 表示主目录。默认为代理记忆目录。"
		},
		"mnemopi.bank": {
			"group": "Mnemopi",
			"label": "Mnemopi 记忆库",
			"description": "可选的共享记忆库基础名称。按项目模式会据此派生项目本地的记忆库。"
		},
		"mnemopi.scoping": {
			"group": "Mnemopi",
			"label": "Mnemopi 作用域",
			"description": "global = 一个共享记忆库；per-project = 每个 cwd 一个隔离记忆库；per-project-tagged = 项目本地写入加上全局召回可见性",
			"options": {
				"global": {
					"label": "全局",
					"description": "所有项目共用一个 Mnemopi 记忆库"
				},
				"per-project": {
					"label": "按项目",
					"description": "按 cwd 基名创建项目本地 Mnemopi 记忆库"
				},
				"per-project-tagged": {
					"label": "按项目（带标签）",
					"description": "写入项目本地记忆库，但合并项目与共享召回结果"
				}
			}
		},
		"mnemopi.embeddingVariant": {
			"group": "Mnemopi",
			"label": "嵌入变体",
			"description": "本地嵌入模型系列。en = 更强的英文模型；multilingual = 跨语言模型。更改此项会在下次启动时重建现有记忆嵌入。",
			"options": {
				"en": {
					"label": "英文（bge-base-en-v1.5）",
					"description": "BAAI/bge-base-en-v1.5（768 维），仅英文"
				},
				"multilingual": {
					"label": "多语言（multilingual-e5-large）",
					"description": "intfloat/multilingual-e5-large（1024 维），跨语言召回"
				}
			}
		},
		"mnemopi.autoRecall": {
			"group": "Mnemopi",
			"label": "Mnemopi 自动召回",
			"description": "在每个会话的首轮召回本地记忆"
		},
		"mnemopi.recallRelevance": {
			"group": "Mnemopi",
			"label": "Mnemopi 召回相关性",
			"description": "在注入前询问 judge 模型角色，每条自动召回的记忆是否与任务相关",
			"options": {
				"auto": {
					"label": "自动",
					"description": "仅在存在原生 judge 后端时过滤；否则注入每一条召回的记忆"
				},
				"on": {
					"label": "开启",
					"description": "用 judge 角色解析出的模型过滤；设备端 judge 可能只来得及回答部分记忆"
				},
				"off": {
					"label": "关闭",
					"description": "从不过滤；注入每一条召回的记忆"
				}
			}
		},
		"mnemopi.autoRetain": {
			"group": "Mnemopi",
			"label": "Mnemopi 自动留存",
			"description": "将已完成的对话轮次留存到本地 Mnemopi 记忆"
		},
		"mnemopi.polyphonicRecall": {
			"group": "Mnemopi",
			"label": "Mnemopi 多声部召回",
			"description": "将图、事实、向量和时间四种声音融合召回，使有关联的记忆无需关键词匹配也能浮现"
		},
		"mnemopi.enhancedRecall": {
			"group": "Mnemopi",
			"label": "Mnemopi 增强召回",
			"description": "为重复和相似的查询（选项相同）缓存召回结果；任何记忆写入都会清除它"
		},
		"mnemopi.proactiveLinking": {
			"group": "Mnemopi",
			"label": "Mnemopi 主动关联",
			"description": "新记忆存储时即纳入情节图，将其与相关实体和记忆关联"
		},
		"mnemopi.noEmbeddings": {
			"group": "Mnemopi",
			"label": "Mnemopi 禁用嵌入",
			"description": "强制使用确定性的仅 FTS 召回，而非向量嵌入"
		},
		"mnemopi.embeddingModel": {
			"group": "Mnemopi",
			"label": "Mnemopi 嵌入模型",
			"description": "高级：显式嵌入模型 ID，会覆盖变体设置。留空则使用 mnemopi.embeddingVariant。"
		},
		"mnemopi.embeddingApiUrl": {
			"group": "Mnemopi",
			"label": "Mnemopi 嵌入 API URL",
			"description": "传给 Mnemopi 的可选 OpenAI 兼容嵌入端点"
		},
		"mnemopi.embeddingApiKey": {
			"group": "Mnemopi",
			"label": "Mnemopi 嵌入 API 密钥",
			"description": "传给 Mnemopi 的可选嵌入 API 密钥"
		},
		"mnemopi.embeddingQueryPrefix": {
			"group": "Mnemopi",
			"label": "Mnemopi 嵌入查询前缀",
			"description": "在嵌入前前置到召回查询的文本，适用于指令微调的嵌入模型（Qwen3-Embedding、E5）；已存储的记忆按原样嵌入"
		},
		"mnemopi.embeddingInputType": {
			"group": "Mnemopi",
			"label": "Mnemopi 嵌入输入类型",
			"description": "在嵌入 API 请求中发送 input_type（召回时为 query，存储记忆时为 passage）；NVIDIA NIM 的非对称嵌入模型需要此项"
		},
		"mnemopi.llmMode": {
			"group": "Mnemopi",
			"label": "Mnemopi LLM 模式",
			"description": "不使用 LLM、使用在线模型（/models 中的 MEMORY 角色，否则用 TINY，再否则用 @smol），或使用远程 OpenAI 兼容端点",
			"options": {
				"none": {
					"label": "无",
					"description": "禁用 Mnemopi 由 LLM 支持的提取"
				},
				"smol": {
					"label": "在线（记忆角色）",
					"description": "使用在线模型（/models 中的 MEMORY 角色，否则用 TINY，再否则用 @smol）"
				},
				"remote": {
					"label": "远程",
					"description": "使用下方的 Mnemopi 远程 LLM 设置"
				}
			}
		},
		"mnemopi.llmBaseUrl": {
			"group": "Mnemopi",
			"label": "Mnemopi LLM 基础 URL",
			"description": "Mnemopi 远程模式的可选 OpenAI 兼容 LLM 端点"
		},
		"mnemopi.llmApiKey": {
			"group": "Mnemopi",
			"label": "Mnemopi LLM API 密钥",
			"description": "Mnemopi 远程模式的可选 LLM API 密钥"
		},
		"mnemopi.llmModel": {
			"group": "Mnemopi",
			"label": "Mnemopi LLM 模型",
			"description": "Mnemopi 远程模式的可选 LLM 模型名称"
		},
		"hindsight.apiUrl": {
			"group": "Hindsight",
			"label": "Hindsight API 地址",
			"description": "Hindsight 服务器 URL（云端或自托管）"
		},
		"hindsight.apiToken": {
			"group": "Hindsight",
			"label": "Hindsight API 令牌",
			"description": "用于需要认证的 Hindsight 服务器的 Bearer 令牌"
		},
		"hindsight.bankId": {
			"group": "Hindsight",
			"label": "Hindsight 记忆库 ID",
			"description": "记忆库标识符（默认：项目名称）"
		},
		"hindsight.scoping": {
			"group": "Hindsight",
			"label": "Hindsight 作用域",
			"description": "global = 一个共享库；per-project = 每个 cwd 一个隔离库；per-project-tagged = 共享库并带项目标签，使全局与项目记忆在召回时合并",
			"options": {
				"global": {
					"label": "全局",
					"description": "一个共享库——每个项目看到相同的记忆"
				},
				"per-project": {
					"label": "按项目",
					"description": "每个 cwd 目录名一个隔离库——项目之间看不到彼此的记忆"
				},
				"per-project-tagged": {
					"label": "按项目（带标签）",
					"description": "共享库，留存时带 project:<cwd> 标签。召回时同时呈现项目记忆与未打标签的全局记忆"
				}
			}
		},
		"hindsight.globalScope": {
			"group": "Hindsight",
			"label": "Hindsight 全局作用域",
			"description": "允许 retain 和 learn 使用 scope: global，这样存储的记忆不带项目标签，所有项目都能召回。需要 global 或 per-project-tagged 作用域"
		},
		"hindsight.autoRecall": {
			"group": "Hindsight",
			"label": "Hindsight 自动召回",
			"description": "在每个会话的第一轮召回记忆"
		},
		"hindsight.autoRetain": {
			"group": "Hindsight",
			"label": "Hindsight 自动留存",
			"description": "每隔 N 轮以及在会话边界留存会话记录"
		},
		"hindsight.retainMode": {
			"group": "Hindsight",
			"label": "Hindsight 留存模式",
			"description": "full-session = 每个会话 upsert 一个文档，last-turn = 分块",
			"options": {
				"full-session": {
					"label": "完整会话",
					"description": "每个会话 upsert 一个文档（推荐）"
				},
				"last-turn": {
					"label": "最后一轮",
					"description": "按轮次边界切分的分块留存"
				}
			}
		},
		"hindsight.mentalModelsEnabled": {
			"group": "Hindsight",
			"label": "Hindsight 心智模型",
			"description": "启动时把精选的反思摘要（心智模型）读入开发者指令。只加载记忆库中已有的模型，不写入。配合 hindsight.mentalModelAutoSeed 可同时自动创建内置种子集。"
		},
		"hindsight.mentalModelAutoSeed": {
			"group": "Hindsight",
			"label": "Hindsight 心智模型自动播种",
			"description": "会话开始时创建记忆库中尚不存在的内置心智模型（project-conventions、project-decisions、user-preferences）。"
		},
		"ttsr.enabled": {
			"group": "规则 (TTSR)",
			"label": "TTSR",
			"description": "当输出匹配规则模式时在中途打断代理（Time-Traveling Stream Rules）"
		},
		"ttsr.judge": {
			"group": "规则 (TTSR)",
			"label": "判定规则",
			"description": "让判定模型角色针对已完成的回复、推理和工具调用逐条检查每个 `question` 规则；回答 yes 就把该规则作为警告注入",
			"options": {
				"auto": {
					"label": "自动",
					"description": "仅当判定角色解析为原生 TypeSafe jev 模型时才判定"
				},
				"on": {
					"label": "开启",
					"description": "无论判定角色解析为哪个模型都判定"
				},
				"off": {
					"label": "关闭",
					"description": "从不判定；question 规则保持不生效"
				}
			}
		},
		"ttsr.contextMode": {
			"group": "规则 (TTSR)",
			"label": "TTSR 上下文模式",
			"description": "TTSR 触发时如何处理部分输出"
		},
		"ttsr.interruptMode": {
			"group": "规则 (TTSR)",
			"label": "TTSR 打断模式",
			"description": "何时在中途打断、何时在完成后注入警告",
			"options": {
				"always": {
					"label": "总是",
					"description": "在正文流和工具流上打断"
				},
				"prose-only": {
					"label": "仅正文",
					"description": "仅在回复/思考匹配时打断"
				},
				"tool-only": {
					"label": "仅工具",
					"description": "仅在工具调用参数匹配时打断"
				},
				"never": {
					"label": "从不",
					"description": "从不打断；完成后注入警告"
				}
			}
		},
		"ttsr.repeatMode": {
			"group": "规则 (TTSR)",
			"label": "TTSR 重复模式",
			"description": "规则如何重复触发：每会话一次，或间隔若干消息后"
		},
		"ttsr.repeatGap": {
			"group": "规则 (TTSR)",
			"label": "TTSR 重复间隔",
			"description": "规则再次触发前需经过的消息数",
			"options": {
				"5": {
					"label": "5 条消息"
				},
				"10": {
					"label": "10 条消息"
				},
				"15": {
					"label": "15 条消息"
				},
				"20": {
					"label": "20 条消息"
				},
				"30": {
					"label": "30 条消息"
				}
			}
		},
		"ttsr.builtinRules": {
			"group": "规则 (TTSR)",
			"label": "内置规则",
			"description": "加载代理自带的默认规则（可用 ttsr.disabledRules 逐条覆盖）"
		},
		"ttsr.disabledRules": {
			"group": "规则 (TTSR)",
			"label": "禁用的规则",
			"description": "要完全忽略的规则名称（对内置默认规则和你自己的规则都生效）"
		},
		"plan.enabled": {
			"group": "模式",
			"label": "计划模式",
			"description": "启用计划模式，在执行前进行只读探索与规划"
		},
		"plan.defaultOnStartup": {
			"group": "模式",
			"label": "启动时进入计划模式",
			"description": "在每个新会话开始时自动进入计划模式"
		},
		"plan.autosave": {
			"group": "模式",
			"label": "自动保存计划",
			"description": "计划模式完成时自动将已批准的计划保存到磁盘"
		},
		"plan.autosaveDir": {
			"group": "模式",
			"label": "自动保存目录",
			"description": "自动保存计划的目录。支持 ~、绝对路径和相对 cwd 的路径。留空则使用 <project>/.omp/plans/。"
		},
		"goal.enabled": {
			"group": "模式",
			"label": "目标模式",
			"description": "启用按会话的目标模式和隐藏的 goal 工具"
		},
		"goal.statusInFooter": {
			"group": "模式",
			"label": "状态栏中的目标状态",
			"description": "在状态栏的目标指示器旁显示 token 预算"
		},
		"goal.continuationModes": {
			"group": "模式",
			"label": "目标延续模式",
			"description": "允许活动目标在轮次间自动延续的运行模式（\"interactive\"、\"rpc\"）"
		},
		"title.icons": {
			"group": "显示",
			"label": "标题图标",
			"description": "新的生成或 /rename 会话标题前部的图标与短代码",
			"options": {
				"nf+emoji": {
					"label": "Nerd Font + Emoji",
					"description": "当 Nerd Font 符号预设能渲染时使用 Nerd Font 字形，否则使用 emoji（默认）"
				},
				"emoji": {
					"label": "Emoji",
					"description": "始终使用 emoji"
				},
				"boring": {
					"label": "朴素",
					"description": "纯文本标题：无图标或代码"
				}
			}
		},
		"title.generator": {
			"group": "模式",
			"label": "标题生成器",
			"description": "由什么根据用户消息为未命名会话命名",
			"options": {
				"fork": {
					"label": "分叉",
					"description": "在会话所用模型上做一次回复的旁支轮次：读取其提示词缓存，并加上卡片图标（默认）"
				},
				"tiny": {
					"label": "Tiny",
					"description": "仅使用标题模型角色；生成不带卡片的纯文本标题"
				}
			}
		},
		"title.refreshOnReplan": {
			"group": "模式",
			"label": "重新规划时刷新标题",
			"description": "在待办初始化重新规划后刷新生成的会话标题，除非标题由用户设置"
		},
		"title.refreshAfterPrompts": {
			"group": "模式",
			"label": "提示词后刷新标题",
			"description": "每隔这么多条操作者提示词，询问判定模型生成的会话标题是否仍贴合对话，不贴合则重新生成",
			"options": {
				"0": {
					"label": "关闭",
					"description": "默认"
				},
				"1": {
					"label": "每条提示词"
				},
				"3": {
					"label": "每 3 条提示词"
				},
				"5": {
					"label": "每 5 条提示词"
				},
				"10": {
					"label": "每 10 条提示词"
				}
			}
		},
		"exa.enabled": {
			"group": "服务",
			"label": "Exa",
			"description": "启用 Exa 网络搜索提供商"
		},
		"exa.searchDelayMs": {
			"group": "服务",
			"label": "Exa 搜索延迟",
			"description": "Exa 网络搜索请求之间的最小延迟（毫秒）；设为 0 可禁用节流"
		},
		"searxng.endpoint": {
			"group": "服务",
			"label": "SearXNG 端点",
			"description": "用于网络搜索的自托管 SearXNG 实例的基础 URL"
		},
		"browser.enabled": {
			"group": "可用工具",
			"label": "浏览器",
			"description": "启用用于脚本化浏览器自动化的浏览器 eval 预置"
		},
		"browser.cdpUrl": {
			"group": "Grep 与浏览器",
			"label": "浏览器 CDP URL",
			"description": "默认的 HTTP CDP 发现端点（例如 http://127.0.0.1:9222），用于接入已有浏览器而不是启动新浏览器。工具调用中显式指定的 app 优先。"
		},
		"browser.relay": {
			"group": "Grep 与浏览器",
			"label": "浏览器中继",
			"description": "通过 omp 浏览器中继驱动你自己的 Chrome 标签页。只需安装一次扩展（`omp browser-relay install`）；Chrome 运行时其原生主机提供中继服务。优先于浏览器 CDP URL；设置 PI_BROWSER_RELAY=0 或 PI_BROWSER_RELAY=1 可覆盖，设为 PI_BROWSER_RELAY=only 则使其成为唯一浏览器（会话从扩展的侧边栏启动）。子代理会跳过它，除非打开时传入 app: \"relay\" 或中继是唯一浏览器。"
		},
		"browser.relayUrl": {
			"group": "Grep 与浏览器",
			"label": "浏览器中继 URL",
			"description": "覆盖本地浏览器中继发现，例如用于访问从另一台机器转发过来的中继。"
		},
		"browser.headless": {
			"group": "Grep 与浏览器",
			"label": "无头浏览器",
			"description": "不显示窗口运行浏览器（禁用以显示窗口）。在引擎自带查看器的平台上（macOS），omp 的 WebKit 标签页会立即获得或失去窗口；其他平台上的可见浏览器是 Chromium，由下一次打开时以新模式启动。"
		},
		"browser.cmux": {
			"group": "Grep 与浏览器",
			"label": "cmux 浏览器",
			"description": "有 cmux 套接字可用时，使用 cmux WKWebView 表面进行浏览器自动化（不适用于子代理）。设置 PI_BROWSER_CMUX=0 或 PI_BROWSER_CMUX=1 可覆盖。"
		},
		"browser.tern": {
			"group": "Grep 与浏览器",
			"label": "Tern 浏览器",
			"description": "在 Tern 窗格内时，把浏览器标签页作为画中画打开在 omp 的窗格之上（原生网页视图），而不是 omp 自己的无头浏览器；当没有 Tern 窗口可以承载时回退到该浏览器。子代理会跳过它，除非打开时传入 app: \"tern\"。显式的 app、中继和浏览器 CDP URL 优先；app \"own\" 可让单次打开退出该模式。设置 PI_BROWSER_TERN=0 或 PI_BROWSER_TERN=1 可覆盖。"
		},
		"browser.webkit": {
			"group": "Grep 与浏览器",
			"label": "WebKit 浏览器",
			"description": "当引擎已安装时，在 omp 自带的 WebKit 引擎中打开浏览器标签页，而不是托管的 Chromium（未安装浏览器时，omp 会先于 Chrome for Testing 把它下载到 ~/.o2/lib/abkit；参见浏览器 WebKit 路径）。在引擎不提供查看器的平台上，Chromium 仍会打开可见浏览器，并接管引擎启动失败的标签页；显式的 app、中继、浏览器 CDP URL、Tern 和 cmux 优先；app \"chromium\" 可让单次打开退出该模式。设置 PI_BROWSER_WEBKIT=0 或 PI_BROWSER_WEBKIT=1 可覆盖。"
		},
		"browser.webkitPath": {
			"group": "Grep 与浏览器",
			"label": "浏览器 WebKit 路径",
			"description": "omp 的 WebKit 引擎：其宿主可执行文件，或一个 ABKit 引擎目录（其中以 ABHost 形式存在；Windows 上为 ABHost.exe）。若未设置，omp 运行已安装的引擎 ~/.o2/lib/abkit/ABHost（Windows 上为 ABHost.exe）。支持 ~。PI_BROWSER_WEBKIT_PATH 会覆盖它。"
		},
		"browser.freezeOnTurnEnd": {
			"group": "Grep 与浏览器",
			"label": "轮次结束时冻结浏览器标签页",
			"description": "当一轮结束时冻结 OMP 拥有的无头 Chromium 标签页，使动画页面在空闲时不再消耗 CPU/GPU。WebKit 标签页不会被冻结：其页面会持续动画，直到关闭或被 browser.idleCloseSec 回收。标签页在下次使用时自动解冻；打开时传 persist:true 可让某个标签页退出该机制。"
		},
		"browser.idleCloseSec": {
			"group": "Grep 与浏览器",
			"label": "浏览器空闲关闭超时",
			"description": "关闭空闲超过这么多秒的 OMP 拥有的无头浏览器标签页和 Tern 浏览器画中画（0 = 从不；会话释放时仍会回收）。绝不触碰中继/CDP/外部启动的浏览器或其他会话的标签页。",
			"options": {
				"0": {
					"label": "从不"
				},
				"900": {
					"label": "15 分钟"
				},
				"1800": {
					"label": "30 分钟"
				},
				"3600": {
					"label": "1 小时"
				}
			}
		},
		"browser.screenshotDir": {
			"group": "Grep 与浏览器",
			"label": "截图目录",
			"description": "保存截图的目录。若未设置，截图会存到临时文件。支持 ~。示例：~/Downloads、~/Desktop、/sdcard/Download（Android）"
		},
		"disassembler.backend": {
			"group": "可用工具",
			"label": "反汇编器",
			"description": "read 与 eval 的 dsm 命名空间中分析选择器的后端；裸可执行文件读取仅显示元数据。Auto 在已安装时使用 IDA Pro，否则使用 Ghidra（首次分析时下载）；Binary Ninja 仅在选中时使用",
			"options": {
				"auto": {
					"label": "自动",
					"description": "找到带 idalib 的安装时使用 IDA Pro，否则使用 Ghidra；绝不使用 Binary Ninja"
				},
				"ghidra": {
					"label": "Ghidra",
					"description": "通过 PyGhidra 使用 Ghidra；未安装时在首次分析时准备 Ghidra 12.2、JDK 25 和 PyGhidra"
				},
				"ida": {
					"label": "IDA Pro",
					"description": "通过 idalib 使用 IDA Pro；找不到安装时禁用分析"
				},
				"binja": {
					"label": "Binary Ninja",
					"description": "通过其无头 Python API 使用 Binary Ninja（需要支持无头模式的许可证）；Auto 绝不会选择它；找不到安装时禁用分析"
				},
				"none": {
					"label": "无",
					"description": "仅显示可执行文件元数据；禁用分析"
				}
			}
		},
		"disassembler.maxOpen": {
			"group": "反汇编器",
			"label": "最大打开数据库数",
			"description": "每个项目同时打开的数据库上限（每个数据库在 omp ps 中是一个反汇编单元，标注其所属后端与二进制文件）；再打开一个会淘汰无人引用的空闲数据库。用完后请关闭保留的 dsm 句柄",
			"options": {
				"2": {
					"label": "2"
				},
				"4": {
					"label": "4"
				},
				"8": {
					"label": "8"
				},
				"16": {
					"label": "16"
				}
			}
		},
		"disassembler.idleCloseSec": {
			"group": "反汇编器",
			"label": "空闲关闭超时",
			"description": "保存并关闭空闲超过指定秒数的无人引用数据库（0 = 从不）；保留的 dsm 句柄保持打开。重新打开时 exec 命名空间会重置",
			"options": {
				"0": {
					"label": "从不"
				},
				"300": {
					"label": "5 分钟"
				},
				"900": {
					"label": "15 分钟"
				},
				"1800": {
					"label": "30 分钟"
				},
				"3600": {
					"label": "1 小时"
				}
			}
		},
		"ida.python": {
			"group": "IDA Pro",
			"label": "IDA Python 解释器",
			"description": "能够导入 ida_domain 和 idapro 的 Python 解释器；留空则自动检测"
		},
		"ida.installDir": {
			"group": "IDA Pro",
			"label": "IDA 安装目录",
			"description": "包含 libidalib 的目录，导出为 IDADIR；留空则自动检测（$IDADIR、ida-config.json、标准安装路径）"
		},
		"ghidra.installDir": {
			"group": "Ghidra",
			"label": "Ghidra 安装目录",
			"description": "Ghidra 12+ 安装目录（包含 Ghidra/application.properties）；留空则使用 $GHIDRA_INSTALL_DIR、Homebrew，否则使用 ~/.omp/ghidra 下的托管下载"
		},
		"ghidra.python": {
			"group": "Ghidra",
			"label": "Ghidra Python 解释器",
			"description": "能够导入 pyghidra 的 Python 解释器；留空则使用由安装包自带 wheel 构建的托管 venv"
		},
		"binja.installDir": {
			"group": "Binary Ninja",
			"label": "Binary Ninja 安装目录",
			"description": "包含 Binary Ninja 核心库的目录，或 macOS 的 .app 包；留空则使用 $BN_INSTALL_DIR、Binary Ninja 用户文件夹中的 lastrun 文件，然后是默认安装位置"
		},
		"binja.python": {
			"group": "Binary Ninja",
			"label": "Binary Ninja Python 解释器",
			"description": "能从安装目录的 python 目录加载 Binary Ninja API 的 Python 3 解释器；留空则自动检测"
		},
		"mcp.enableProjectConfig": {
			"group": "发现与 MCP",
			"label": "MCP 项目配置",
			"description": "从项目根目录加载 .mcp.json/mcp.json"
		},
		"mcp.startupTimeoutMs": {
			"group": "发现与 MCP",
			"label": "MCP 启动窗口",
			"description": "等待初始 MCP 工具发现的毫秒数；0 表示一直等到连接稳定"
		},
		"mcp.shared": {
			"group": "发现与 MCP",
			"label": "共享 MCP 服务器",
			"description": "通过守护进程运行 MCP 服务器，让每个 omp 实例对每个服务器共用同一个进程和缓存的工具目录。持有会话的服务器仍为每个实例保留一个进程（不可用时回退为私有服务器）"
		},
		"mcp.idleStopMinutes": {
			"group": "发现与 MCP",
			"label": "MCP 空闲停止",
			"description": "共享 MCP 服务器闲置指定分钟数后停止；下次请求时自动重启"
		},
		"mcp.evalNamespaces": {
			"group": "发现与 MCP",
			"label": "MCP eval 命名空间",
			"description": "将每个 MCP 服务器暴露为 eval 全局对象（github.create_issue(...)），而不是顶层工具或工具命令"
		},
		"mcp.builtinTransforms": {
			"group": "发现与 MCP",
			"label": "MCP 内置转换",
			"description": "跳过 omp 自带工具已替代的已知 MCP 服务器（如 eval 运行 JavaScript 时的 Codex node_repl）"
		},
		"mcp.renderMarkdownResults": {
			"group": "发现与 MCP",
			"label": "MCP Markdown 结果",
			"description": "将会话记录中的非 JSON MCP 文本结果渲染为 Markdown"
		},
		"mcp.notifications": {
			"group": "发现与 MCP",
			"label": "MCP 更新注入",
			"description": "将 MCP 资源更新注入代理对话"
		},
		"mcp.notificationDebounceMs": {
			"group": "发现与 MCP",
			"label": "MCP 通知防抖",
			"description": "MCP 资源更新注入对话前的防抖窗口（毫秒）"
		},
		"secrets.enabled": {
			"group": "隐私",
			"label": "隐藏机密",
			"description": "在发送给 AI 提供商前混淆已配置的机密，并遮蔽凭据格式的令牌"
		},
		"tts.localVoice": {
			"group": "服务",
			"label": "本地 TTS 音色",
			"description": "本地 TTS 后端使用的 Phonon 音色（美式/英式，女声/男声）",
			"options": {
				"harper": {
					"label": "Harper（美式女声）"
				},
				"hadley": {
					"label": "Hadley（美式女声）"
				},
				"delia": {
					"label": "Delia（美式女声）"
				},
				"everly": {
					"label": "Everly（美式女声）"
				},
				"easton": {
					"label": "Easton（美式男声）"
				},
				"preston": {
					"label": "Preston（美式男声）"
				},
				"miles": {
					"label": "Miles（美式男声）"
				},
				"trevor": {
					"label": "Trevor（美式男声）"
				},
				"maeve": {
					"label": "Maeve（英式女声）"
				},
				"bryony": {
					"label": "Bryony（英式女声）"
				},
				"edwin": {
					"label": "Edwin（英式男声）"
				},
				"hugh": {
					"label": "Hugh（英式男声）"
				}
			}
		},
		"tts.localSpeed": {
			"group": "服务",
			"label": "本地 TTS 语速",
			"description": "本地 TTS 后端的语速（tts 工具、omp say）。1 = 正常；限制在 0.8–1.3",
			"options": {
				"1": {
					"label": "1×（正常）"
				},
				"0.8": {
					"label": "0.8×"
				},
				"0.9": {
					"label": "0.9×"
				},
				"1.1": {
					"label": "1.1×"
				},
				"1.2": {
					"label": "1.2×"
				},
				"1.3": {
					"label": "1.3×"
				}
			}
		},
		"speech.enabled": {
			"group": "服务",
			"label": "语音朗读",
			"description": "在助手输出流式生成时通过扬声器朗读"
		},
		"speech.cloud": {
			"group": "服务",
			"label": "云端语音朗读",
			"description": "通过 modelRoles.speech 及其回退中配置的云端语音模型（openai-speech/xai-tts）朗读，并把每个朗读片段发送到该端点。关闭时朗读仍使用本地 Phonon"
		},
		"speech.mode": {
			"group": "服务",
			"label": "语音朗读模式",
			"description": "朗读内容：all = 助手消息 + 思考；assistant = 仅消息；yield = 仅在回合结束时朗读最后一条消息",
			"options": {
				"all": {
					"label": "全部（消息 + 思考）"
				},
				"assistant": {
					"label": "助手消息"
				},
				"yield": {
					"label": "仅最后一条消息"
				}
			}
		},
		"speech.enhanced": {
			"group": "服务",
			"label": "增强语音改写",
			"description": "合成前用 tiny/smol 模型将助手输出改写为自然口语（描述代码、去掉链接和 markdown）。失败时回退到机械清理"
		},
		"speech.voice": {
			"group": "服务",
			"label": "语音朗读音色",
			"description": "朗读助手输出时使用的 Phonon 音色",
			"options": {
				"harper": {
					"label": "Harper（美式女声）"
				},
				"hadley": {
					"label": "Hadley（美式女声）"
				},
				"delia": {
					"label": "Delia（美式女声）"
				},
				"everly": {
					"label": "Everly（美式女声）"
				},
				"easton": {
					"label": "Easton（美式男声）"
				},
				"preston": {
					"label": "Preston（美式男声）"
				},
				"miles": {
					"label": "Miles（美式男声）"
				},
				"trevor": {
					"label": "Trevor（美式男声）"
				},
				"maeve": {
					"label": "Maeve（英式女声）"
				},
				"bryony": {
					"label": "Bryony（英式女声）"
				},
				"edwin": {
					"label": "Edwin（英式男声）"
				},
				"hugh": {
					"label": "Hugh（英式男声）"
				}
			}
		},
		"speech.speed": {
			"group": "服务",
			"label": "语音朗读语速",
			"description": "朗读助手输出时的语速。1 = 正常；限制在 0.8–1.3",
			"options": {
				"1": {
					"label": "1×（正常）"
				},
				"0.8": {
					"label": "0.8×"
				},
				"0.9": {
					"label": "0.9×"
				},
				"1.1": {
					"label": "1.1×"
				},
				"1.2": {
					"label": "1.2×"
				},
				"1.3": {
					"label": "1.3×"
				}
			}
		},
		"stt.enabled": {
			"group": "语音",
			"label": "语音转文字",
			"description": "启用通过麦克风进行语音转文字输入"
		},
		"stt.submitTrigger": {
			"group": "语音",
			"label": "语音转文字提交触发",
			"description": "选择语音听写何时自动提交：从不、松开（2 个词以上）、松开且句子完整，或当我说“提交”。",
			"options": {
				"never": {
					"label": "从不",
					"description": "从不自动提交；插入听写内容并留在编辑器中。"
				},
				"release": {
					"label": "松开",
					"description": "松开时若话语有 2 个及以上单词则提交，以避免误发送。"
				},
				"release-complete": {
					"label": "松开且句子完整",
					"description": "松开时若话语以句末标点（. ? ! 等）结尾则提交。"
				},
				"say-submit": {
					"label": "当我说“提交”时",
					"description": "若话语以包含 'submit' 的单词结尾则提交（提交前会去掉该词）。"
				}
			}
		},
		"live.voice": {
			"group": "服务",
			"label": "实时语音音色",
			"description": "实时语音会话的音色；自定义实时端点可能支持其他名称（在配置中设置）",
			"options": {
				"arbor": {
					"label": "Arbor"
				},
				"aube": {
					"label": "Aube"
				},
				"breeze": {
					"label": "Breeze"
				},
				"bubbie": {
					"label": "Bubbie"
				},
				"cove": {
					"label": "Cove"
				},
				"ember": {
					"label": "Ember"
				},
				"haetsal": {
					"label": "Haetsal"
				},
				"hanul": {
					"label": "Hanul"
				},
				"himari": {
					"label": "Himari"
				},
				"juniper": {
					"label": "Juniper"
				},
				"leher": {
					"label": "Leher"
				},
				"maple": {
					"label": "Maple"
				},
				"marin": {
					"label": "Marin"
				},
				"miko": {
					"label": "Miko"
				},
				"neer": {
					"label": "Neer"
				},
				"porto": {
					"label": "Porto"
				},
				"rindo": {
					"label": "Rindo"
				},
				"rio": {
					"label": "Rio"
				},
				"rivage": {
					"label": "Rivage"
				},
				"selva": {
					"label": "Selva"
				},
				"sol": {
					"label": "Sol"
				},
				"sonna": {
					"label": "Sonna"
				},
				"spruce": {
					"label": "Spruce"
				},
				"tinta": {
					"label": "Tinta"
				},
				"vale": {
					"label": "Vale"
				},
				"viola": {
					"label": "Viola"
				}
			}
		},
		"live.endpoint": {
			"group": "服务",
			"label": "实时端点",
			"description": "用于实时语音的 OpenAI Realtime WebRTC 兼容服务器基础 URL（例如 http://127.0.0.1:8080/v1），替代 Codex；留空则使用 Codex"
		},
		"live.apiKey": {
			"group": "服务",
			"label": "实时端点 API 密钥",
			"description": "仅发送给实时端点的 Bearer 密钥：字面值、环境变量名或 !command"
		},
		"collab.relayUrl": {
			"group": "协作",
			"label": "中继 URL",
			"description": "/collab 使用的中继（wss://host[:port]）"
		},
		"collab.webUrl": {
			"group": "协作",
			"label": "Web UI 地址",
			"description": "/collab 链接使用的浏览器 UI；留空则由 collab.relayUrl 推导；显式 http:// 仅限 localhost"
		},
		"collab.displayName": {
			"group": "协作",
			"label": "显示名称",
			"description": "向其他协作参与者显示的名称（默认：操作系统用户名）"
		},
		"collab.autoStart": {
			"group": "协作",
			"label": "自动启动",
			"description": "每个交互式会话启动时通过 collab.relayUrl 托管，并发布到本地注册表（omp collab list）；切换会话时轮换房间",
			"options": {
				"off": {
					"label": "关闭",
					"description": "仅在运行 /collab 时共享"
				},
				"view": {
					"label": "仅查看",
					"description": "自动托管；注册表分发仅查看链接（omp collab link --view）"
				},
				"control": {
					"label": "控制",
					"description": "自动托管；注册表分发可向会话发送提示词的控制链接"
				}
			}
		},
		"share.serverUrl": {
			"group": "协作",
			"label": "共享服务器",
			"description": "/share 使用的查看器/上传基础地址（加密 blob 上传 + 查看器；链接为 <base>/<id>#<key>）"
		},
		"share.store": {
			"group": "协作",
			"label": "共享存储",
			"description": "/share 上传加密会话 blob 的位置",
			"options": {
				"blob": {
					"label": "加密 Blob",
					"description": "上传到共享服务器（无需 GitHub 账户；避免 gist API 速率限制）"
				},
				"gist": {
					"label": "GitHub Gist",
					"description": "推送到私密 gist（需要已认证的 gh），失败时回退到共享服务器"
				}
			}
		},
		"share.redactSecrets": {
			"group": "协作",
			"label": "共享机密遮蔽",
			"description": "上传前对 /share 快照运行机密混淆器（使用 secrets.* 配置）"
		},
		"stream.serverUrl": {
			"group": "流式输出",
			"label": "流服务器",
			"description": "`omp stream` 使用的实时流服务器（https://host[:port]）；观众在 <base>/<你的 Stencil 用户名> 观看"
		},
		"stream.redactPatterns": {
			"group": "流式输出",
			"label": "额外遮蔽模式",
			"description": "除 env/secrets.yml 的值和内置凭据格式外，从每条流式记录中额外遮蔽的正则表达式"
		},
		"telemetry.otlpExportEnabled": {
			"group": "隐私",
			"label": "OTLP 遥测导出",
			"description": "允许 OMP 使用 OTEL_* 端点导出追踪、日志和指标。更改在下次启动时生效。"
		},
		"spotlight.experiment.enabled": {
			"group": "开发者",
			"label": "Spotlight 实验",
			"description": "使用 Stencil Spotlight 对工具输出进行整形并对查找结果排序，同时把每个整形后的结果记录到会话"
		}
	}
};
