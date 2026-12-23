# PC 页面样式

生成或修改页面时，按 [PC 样式 Skill](.agents/skills/dczy-pc-style/SKILL.md) 生成局部 CSS。视觉规范、Vue 示例和截图均在 Skill 内，按需查阅。

- 通用界面优先使用主题变量。业务色允许手写。保留组件已有的宽度、尺寸、全屏和交互行为，按需给具体组件添加规范类。
- 查询列表优先复用 DLayout，站点选择用 DStationAddressSelect，基础控件用 Element Plus。不要为单个页面改全局样式或检查规则。
- 交付前运行 `pnpm check:design`、`pnpm style:check`、`pnpm lint`、`pnpm typecheck`、`pnpm test`。改动规范、依赖或构建时，另跑 `pnpm build:dev`、`pnpm build:test`、`pnpm build:pro`。说明异常与未验证项。
