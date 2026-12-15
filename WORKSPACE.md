# 小四轴 ToF 避障项目工作区

> 文档编号：WS-GOV-001  
> 版本：v3.0
> 状态：生效  
> 生效日期：2026-12-11  
> 规则维护者：Codex  
> 适用范围：用户、Codex、DSH

## 1. 项目基线

项目目标是设计一台小型四轴飞行器，通过多个 ToF 测距模块获得近距障碍信息，实现避障或避障辅助功能。已知硬件条件如下：

- 电机：4 个 1104、4300KV、1–2S 电机，单个约 5.7 g；配 3030 桨时 7.4 V 下单桨满油门约 83 g / 2.5 A。
- 动力电源：2S；电调可独立或 4 合 1，具体型号、持续电流、协议和重量仍待确认。
- 飞控：自行设计 PCB，计划通过嘉立创打板。
- 感知：多个 ToF 模块，型号、数量、量程、视场角、接口和安装位置待确认。

当前阶段是项目治理和工作区初始化。除上述已知条件外，飞控架构、软件平台、传感器配置、避障策略、机体尺寸和重量指标均未冻结。任何未写入正式计划书的内容都不得被视为设计结论。

项目成功的必要条件是：安全、可测试、可制造、接口清晰，并且关键决策有记录、关键结果有证据。

版本管理仓库为 `https://github.com/fffrororo/4_axis_tof.git`，默认分支为 `main`。

## 2. 角色与权限

### 2.1 用户

- 是需求、预算、采购、打板、上电和飞行测试的最终批准人。
- 回答阻塞性问题，确认安全边界和验收结果。
- 对涉及真实硬件、费用或人身安全的事项给予明确授权。

### 2.2 Codex

- 担任任务发布者和技术负责人。
- 澄清需求，拆分任务，编写执行计划书，定义交付物和验收标准。
- 审核 DSH 的执行结果，记录偏差，安排返工或进入下一任务。
- 维护 `codex_ws`，并向 `dsh_ws` 的任务收件箱发布已批准计划。
- 不得把待确认事项静默写成设计结论。

### 2.3 DSH

DSH 指 DeepSeek Harness（DeepSeekHardness）桌面应用所承载的 Agent。本项目通过其官方 `dsh` CLI 的 `headless` profile 手动派发任务，不依赖模拟鼠标或键盘操作 GUI。

DSH 是受计划约束的执行角色，不是需求所有者。DSH 的默认职责如下：

1. 先阅读根目录 `WORKSPACE.md` 和当前任务的批准版计划书。
2. 严格按计划中的范围、输入、步骤、输出路径和验收标准执行。
3. 将工作文件放在 `dsh_ws` 对应分类目录，将执行报告放在 `dsh_ws/00_management/reports`。
4. 保留可复核的证据、原始数据、命令、版本和来源。
5. 遇到信息不足、接口冲突、安全风险、工具缺失或计划不可行时停止相关步骤，并提交问题报告。
6. 只修改自己获准修改的文件，不覆盖其他角色的产物。

DSH 不得自行完成以下事项：

- 修改用户需求、验收标准、接口定义或安全阈值。
- 在未获批准时采购器件、提交 PCB 打板或发布生产文件。
- 在未完成检查表和未获批准时给真实硬件上电、烧录、驱动电机或安装螺旋桨。
- 伪造测试结果，或用“应该可以”“理论上正常”代替证据。
- 删除 `codex_ws`、历史版本或他人的交付物。

DSH 自动化入口：

- 命令行：`D:\deepseekharness_software\resources\runtime\cli\bin\dsh.cmd`
- 执行模式：`dsh --profile headless --json "<task>"`
- 默认工作目录：`D:\4_axis_tof_ws`
- 任务收件箱：`dsh_ws/00_management/inbox/TASK-ID/plan.md`
- 派发脚本：`scripts/dsh/dispatch-pending.ps1`
- 派发日志：`dsh_ws/00_management/logs/dsh-dispatch/`
- 桌面工作区：`D:\4_axis_tof_ws`，已添加到 DSH 左侧工作区列表。
- 聚焦 DSH：`scripts/dsh/show-workspace.ps1`。
- headless 会话和桌面 GUI 会话分开保存；需要人工观察时在桌面工作区新建会话。
- 默认模型：OpenCodeGo `opencode-go/deepseek-v4.1-flash`，显示名 `DeepSeek V4.1 Flash 1017`，推理等级 `high`。
- DSH 项目专用 home：`dsh_ws/00_management/dsh_home`。
- DSH 项目专用 TEMP/TMP：`dsh_ws/00_management/runtime_tmp`。
- 用户级 `DSH_HOME`、`TEMP/TMP`、`OPENCODE_*`、`XDG_*` 和包缓存已重定向到 `D:\4_axis_tof_ws`。
- `C:\Users\asus\.dsh` 仅为指向工作区 `dsh_home` 的目录联接，不保存独立 C 盘数据。
- DSH 派发脚本强制 `Push-Location D:\4_axis_tof_ws`，并在目标位于工作区外时拒绝启动。

## 3. 目录所有权与分类

`codex_ws` 和 `dsh_ws` 使用相同的分类结构：

| 目录 | 内容 |
| --- | --- |
| `00_management` | 任务、计划、报告、评审、决策、风险、日志、收件箱和模板 |
| `01_requirements` | 需求、指标、约束、验收标准和问题清单 |
| `02_architecture` | 系统架构、接口、状态机、架构决策记录 |
| `03_hardware` | 原理图、PCB、BOM、电源预算、器件资料、制造文件 |
| `04_firmware` | 固件源码、配置、构建脚本、烧录说明 |
| `05_algorithms` | ToF 处理、滤波、避障、控制、仿真和参数 |
| `06_mechanical` | 机体、安装、装配、CAD 和重量重心资料 |
| `07_test` | 测试计划、原始数据、测试报告和问题复现 |
| `08_release` | 可交付版本、发布说明、生产包和用户文档 |
| `99_archive` | 已废止但仍需追溯的资料 |

`00_management` 的统一子目录为：`tasks`、`reports`、`reviews`、`decisions`、`risks`、`issues`、`logs`、`inbox`、`_templates`。

仓库根目录的 `scripts/git` 和 `scripts/dsh` 属于共享自动化基础设施，不属于任一侧业务产物。

所有权规则：

- Codex 负责维护 `codex_ws`。
- DSH 负责在 `dsh_ws` 中生成执行产物。
- Codex 只允许向 `dsh_ws/00_management/inbox/TASK-ID/` 发布批准版计划书。
- DSH 不得修改 `codex_ws`。需要变更时使用问题报告或交接说明。
- 任何目录清理、移动或归档都必须保留来源和替代关系，不得破坏可追溯性。

## 4. 任务编号与文件命名

任务编号格式：`TASK-YYYYMMDD-NNN_短名称`，例如 `TASK-20261211-002_POWER_BUDGET`。

- 一个任务对应一个独立目录，计划书命名为 `plan.md`。
- 计划发布到 DSH 后，执行副本路径为 `dsh_ws/00_management/inbox/TASK-ID/plan.md`。
- DSH 执行报告命名为 `TASK-ID_execution-report.md`。
- Codex 评审报告的默认路径为 `codex_ws/00_management/reviews/TASK-ID_review.md`。
- 问题报告命名格式为 `TASK-ID_issue-NNN_短名称.md`。
- 设计文件使用 `名称_v主版本.次版本`，禁止只使用 `final`、`最终版`、`new` 等无法追溯的名称。
- Markdown 文件必须包含标题、文档编号或任务编号、版本、状态、负责人、更新日期。
- 生成文件应保留源文件、生成脚本、工具版本和重建方法；只提交导出结果不算完整交付。

## 5. 强制工作流

### 5.0 数据落盘位置

本项目所有生成物、临时文件、缓存、会话记录和下载内容必须保存在
`D:\4_axis_tof_ws` 内。

强制规则：

- 禁止主动向 `C:` 创建、复制或下载任何项目文件。
- DSH 启动前必须设置项目内 `DSH_HOME`、`TEMP`、`TMP`、`TMPDIR`、`XDG_CACHE_HOME`、
  `npm_config_cache` 和 `PNPM_STORE_DIR`。
- 派发脚本必须先验证这些路径位于工作区内，路径检查失败时不得启动 DSH。
- DSH 凭据不得复制到 Git 工作树；只在启动进程中临时通过环境变量注入。
- 需要系统安装、驱动或应用运行时产生的不可控缓存时，必须单独说明，不得把项目产物混入其中。

### 5.1 需求接收

Codex 将用户请求整理为任务目标、范围、非范围、已知输入、未知项和安全影响。存在关键歧义时，计划状态为 `AWAITING_INPUT`，不得发布给 DSH。

需要用户确认时，统一在当前对话界面中以“问题 + 选项 + 推荐值”的形式提问。不得启动 Windows MessageBox、WinForms 对话框或其他操作系统级弹窗作为项目问题收集方式。

### 5.2 计划编写

Codex 使用执行计划模板编写 `plan.md`，至少包含：

- 任务目标与背景。
- 输入、假设和待确认项。
- 明确的范围与非范围。
- 分步执行方案。
- 交付物及绝对或工作区相对路径。
- 验收标准和验证证据。
- 风险、安全门和需要用户批准的动作。
- DSH 的停止条件与升级方式。

### 5.3 计划批准与发布

计划默认需要用户明确批准。若用户在原任务中已经明确授权直接执行，Codex 可以标记 `APPROVED`，但仍必须保留计划书和批准依据。

只有状态为 `APPROVED` 且版本、范围和验收标准完整的计划才能发布到 DSH 收件箱。计划修订时必须递增版本，并明确旧版本是否作废。

发布后，由用户或 Codex 手动运行 `scripts/dsh/dispatch-pending.ps1`，按计划哈希派发一次。任务目录中的 `.hold` 文件可阻止派发。派发日志只处理 stdout、stderr 和派发状态，不能替代 DSH 的执行报告。

### 5.4 DSH 执行

DSH 开始前检查任务编号、计划版本、输入文件和批准状态。执行中只完成计划内工作，并按分类目录保存产物。每次真实硬件操作前必须核实对应的安全门。

### 5.5 DSH 报告

完成后，DSH 必须提交执行报告，说明：

- 实际完成项和证据路径。
- 使用的工具、版本和关键命令。
- 验收标准逐项结果。
- 与计划的偏差及原因。
- 未解决问题、风险和下一步建议。
- 是否触碰真实硬件、费用或生产动作。

### 5.6 Codex 评审与关闭

Codex 按验收标准复核证据，给出 `PASS`、`PASS_WITH_ACTIONS` 或 `FAIL`。未通过项进入返工任务或问题清单。只有交付物完整、证据可复核、未决问题已记录后，任务才能标记为 `DONE`。

### 5.7 Git 版本管理

- 远端：`origin`，URL 为 `https://github.com/fffrororo/4_axis_tof.git`。
- 分支：`main`，跟踪 `origin/main`。
- 仓库级身份：`fffrororo <fffrororo@users.noreply.github.com>`。
- 当前 Windows 网络对默认 Schannel 路径不稳定，因此仓库固定使用 `http.sslBackend=openssl` 和 `http.version=HTTP/1.1`。
- 自动推送只发生在本地提交完成后，不会自动提交或暂存文件。
- 提交后钩子调用 `scripts/git/auto-push.ps1`，失败日志写入 `codex_ws/00_management/logs/git-auto-push.log`。
- 推送失败不回滚本地提交；网络或认证恢复后运行 `scripts/git/publish.ps1` 补推。

## 6. 状态定义

| 状态 | 含义 |
| --- | --- |
| `DRAFT` | 计划正在编写，不可执行 |
| `AWAITING_INPUT` | 缺少关键信息，不可执行 |
| `APPROVED` | 已批准，可由 DSH 执行 |
| `IN_PROGRESS` | DSH 正在执行 |
| `BLOCKED` | 因外部条件或明确障碍暂停 |
| `REVIEW` | 执行完成，等待 Codex 或用户评审 |
| `DONE` | 验收完成并关闭 |
| `CANCELLED` | 明确取消，保留记录 |

## 7. 完成标准

计划进入可执行状态前必须满足：

- 目标、范围、非范围、输入和输出明确。
- 关键参数有来源，未知项已被标出。
- 每一步有负责人、产物和验收方法。
- 高风险动作有单独批准门。
- DSH 能判断何时停止并升级。

任务进入 `DONE` 前必须满足：

- 计划要求的产物存在且路径正确。
- 验收标准逐项有证据。
- 关键文件和二进制产物有版本。
- 偏差、风险和未决问题已记录。
- Codex 或用户完成评审。

## 8. 技术与安全约束

- 所有器件选型必须对应具体型号和可核实的数据手册，不得只写封装或模糊参数。
- 2S 电压、瞬态电流、BEC 能力、连接器载流、反接保护、浪涌和热设计必须纳入电源预算。
- 飞控引脚、接口电平和通信地址必须通过原理图与固件配置双向核对。
- ToF 数据必须定义超时、无效值、串扰、反射率异常、遮挡和单点故障处理。
- 避障功能必须有明确失效策略，不得让传感器故障导致不可预测的飞行动作。
- 实时控制链路不得依赖阻塞式长延时；采样、控制、日志和通信任务的时序必须有预算。
- 首次上电使用限流电源，拆除螺旋桨，逐级验证电源、时钟、烧录、传感器、电调和电机方向。
- 螺旋桨只能在完成静态检查、限幅测试和保护措施后安装。
- PCB 下单前必须完成原理图评审、封装和引脚复核、ERC、DRC、嘉立创 DFM 检查、3D 预览、BOM 与替代料确认。
- 未经用户明确批准，不提交订单、不产生费用、不发布最终生产包。
- 不把未经验证的仿真、估算或网传结论写成实测结果。

## 9. 变更与升级

需求、接口、电气参数、控制策略、验收标准或安全边界的变更必须形成变更记录。DSH 无权直接实现变更，应停止受影响的步骤并提交问题报告。

发现以下任一情况时，DSH 必须立即停止相关工作：

- 输入资料互相矛盾。
- 计划缺少必要参数却要求给出确定性结果。
- 操作可能造成器件损坏、人员伤害、数据丢失或不可逆生产费用。
- 当前工具或权限无法完成任务，但仍可通过继续操作掩盖问题。
- 实测结果与验收标准冲突。

## 10. 当前状态

- 工作区骨架已建立。
- 根目录治理规则已建立。
- 当前任务 `TASK-20261211-001_WORKSPACE_BOOTSTRAP` 已完成工作区初始化，不包含技术设计结论。
- Git 远端已关联，首次提交已推送，自动推送与 DSH headless 手动派发脚本已建立。
- Windows 计划任务 `DSH Project Dispatcher` 已禁用，DSH 默认由用户手动触发。
- `TASK-20261211-003_DSH_ONBOARDING` 已由 DSH 执行并通过 Codex 评审。
- DSH 桌面应用中已显示 `4_axis_tof_ws`，并完成首个可见只读会话。
- DSH 全局、desktop 和 headless 默认模型已统一为 `DeepSeek V4.1 Flash 1017`，实际调用已验证。
- 飞控芯片选型与 ToF 安装方案已完成 v0.1，经 DSH 独立评审后修订为 v0.2。
- v0.2 已关闭 MCU 引脚、电源链、ToF 功耗和机械图阻塞项。
- v0.3 已扩展为前/后/左/右/上/下六向 ToF，并完成 30.5 × 30.5 mm 飞控板顶视图与等轴测概念渲染。
- v0.3 的 F405 + VL53 方案仍在概念阶段；TIO-Former 论文评估建议改为 H743 飞控 + 独立 Linux/ROS 2 伴飞板。
- v0.4 已形成 H743 + LicheeRV Nano 级伴飞板 + 六向 TOFSense-M 的双板架构草案和初版 BOM，尚未冻结引脚与封装。
- 1104/4300KV/3030 的 2S 满油门总推力约 332 g。修正后的无图传六向 ToF 原型账面基线为 149.7 g。
- 3030 的台架首飞门 2.1:1 对应 158.1 g，但按 k=0.93 装机修正后仅对应 147.0 g；160 g 只能作为系留/限幅测试上限。
- GF3018 两叶桨表列 7.4 V 总推力约 376 g，已冻结为首版主测试桨，仍需四机同架实测。
- 首版不安装数字图传。
- 用户已指定分电板与机架一体。DSH 证明 90 mm + GF3018 桨盘重叠 11.2 mm，当前修正为 100 × 100 mm 圆角正方形候选。
- 已确认 4 个 0.6 g 独立电调，总重 2.4 g；单只 6 A 峰值、4 A 持续建议、1–2S、无 BEC。
- 一体板承担电池入口、20A 动力分配、总电流/电压检测、5V 电源、飞控/ToF/未来伴飞板三路限流供电。
- GF3018 满电单路约 3.37 A，对 4 A 持续建议只有约 19% 余量，不能长期满油门。
- 飞控板改为单路 5V 输入，先由 H743 直接接六路 ToF；算力不足时再增加 LicheeRV Nano 级伴飞板。
- 整机质量、动力、续航和称重门见 `codex_ws/03_hardware/SYSTEM_MASS_BUDGET_v0.6.md`。
- 嘉立创 CLI 已创建 eprj3 概念工程；修正后的等比效果图见 `codex_ws/03_hardware/jlc_preview/PDB_FRAME_RENDER_v0.2.png`。
- 100 mm 一体板 Stage 1 质量基线为 161.6–167.6 g；直接增加伴飞板会跌破 2.1:1，Stage 2 必须先重新设计。
- 飞控已改为自建 `STM32F405RGT6`。
- ToF 已确认方案 A：前向 `VL53L5CX`，后/左/右/上/下 `VL53L1X`，全部通过 `TCA9548A` 接 I2C1。
- 伴飞板首版不安装，只预留安装位置、独立 5V、UART、EN、SYNC 和 RESET。
- DSH 已完成 F405 引脚评审。已采纳 R1：L1X INT 仅测试点、L5CX INT=PB4、PB2/PB3空置、PDB→FC 8-pin、伴飞5V独立电源、ToF六路PPTC。
- 当前飞控参考设计见 `codex_ws/03_hardware/F4_PINMAP_v0.2.md` 和 `codex_ws/02_architecture/FC_ARCHITECTURE_v1.1.md`。
- 用户已确认两块 PCB 使用两个独立嘉立创工程，DSH 用嘉立创 CLI 绘制参考原理图，不进行 layout。
- 电调已确认 PWM 输入，焊盘为 B+/B-/S/LED/U/V/W。
- 立创商城 L5CX 裸片有货，L5CX-SATEL、L1X-SATEL 和现有 L1X 模块均缺货；原理图先保留六路通用 6-pin 并标 TBD。
- DSH 已完成质量、动力与 v0.4 BOM 独立评审，6 项阻塞结论已吸收到 v0.5 架构和 BOM。
- 项目问题确认方式已改为当前对话中的对话框式提问，不再使用 Windows 系统弹窗。
- 100 mm 一体板是否采用 1.6 mm 或 2.0 mm、开槽外形、法兰衬套和具体孔位仍待验证。
- 电调控制协议、尺寸、焊盘和数据手册仍缺失。
- F405 引脚功能已通过评审；VL53 模块电平、L5CX ULD Flash 链接预算、PX4 mux 锁和 0.6 g 电调协议仍未关闭。
- 原理图 v1.2 已完成全页接线与 Datasheet 追溯审计，输出位于嘉立创目录和 `dsh_ws/03_hardware/jlc_schematics/`。
- v1.2 修复了 FC P1 的多部件不可见电源脚误布线：`PD2` 行只保留 `UART5_RX`，`PH0/PH1` 行只保留 `HSE_IN/HSE_OUT`。
- 28 页机器连接审计为 `0 error / 0 warning`；PDB 48 个网络、FC 92 个网络与 v1.1 逐引脚差异为 0。
- `U1` 仍为 58 个已连接脚加 6 个显式 NC，合计 64 脚；9 个电源脚网络正确。
- 当前 DRC 为 0 error；PDB 13 条、FC 2 条 warning。文本×文本重叠为 0，但器件文字进入标题栏区域的统计仍有 PDB 64、FC 147 条。
- Datasheet 索引共 192 条，全部位号有追溯记录；其中 `EXACT` 53、`FAMILY_REFERENCE` 39、`TBD_BOM_FREEZE` 100。
- 计划点名的 13 颗核心芯片均有精确 Datasheet；通用阻容、电感、部分连接器、ToF 模块、电调、保险和蜂鸣器仍需在 BOM 冻结时补齐。
- v1.2 评审状态为 `PASS_WITH_ACTIONS`。layout 前需在 GUI 标准化 PDB `R2` 与 FC `J10`、确定 `3V3_PG` 去向，并决定标题栏叠压处理方式。
- v1.0/v1.1 产物、网表、PDF、PNG、目检记录和 SHA256 清单已归档到 `dsh_ws/03_hardware/jlc_schematics/` 与 `dsh_ws/99_archive/`；v1.2 产物和证据已纳入版本管理。
- `TASK-20261215-001` 已完成 C 盘落盘审计：DSH home 约 1.23 GB 和 opencode-console 插件约 330 MB 已迁至工作区；C 盘系统 TEMP 中已无 DSH/opencode 临时目录。
- 剩余显示为 C 盘路径的 `C:\Users\asus\.dsh` 是 Junction，物理数据位于 `D:\4_axis_tof_ws\dsh_ws\00_management\dsh_home`。
- 仍有 3 个 opencode 数据库文件约 8.54 MB 位于 C 盘，由用户当前可见的 OpenCode 桌面窗口占用；该窗口关闭后可继续迁移。
- DSH 已完成分电板与阶段计算评审，5 个方案级阻塞已吸收到 v0.7；反接保护、BUCK、三路 eFuse、保险、I2C 反灌和实际板框仍未冻结。
- TOFSense-M 官方数据手册、LicheeRV Nano 实际 UART 数、USB/电池 ORing、20A 输入保护和 5V 新器件的 JLC 封装仍是原理图前阻塞项。
- 首轮待确认问题见 `codex_ws/01_requirements/OPEN_QUESTIONS.md`。

