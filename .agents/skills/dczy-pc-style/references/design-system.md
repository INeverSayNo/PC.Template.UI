# PC 视觉规范

本文中代码路径相对于目标项目根目录。本文与基线内的固定规范（`src/styles/tokens/fixed.css`）、默认色板（`src/styles/tokens/palette.json`）和语义映射（`src/styles/var.css`）共同定义项目样式。具体组件验收值优先于通用说明。例如表头使用 N50 浅底，小号按钮的 26px 只适用于按钮。

## 新项目换色

只替换 `src/config/theme.ts` 中的默认导出值，保留其类型约束。以下示例单独调整 B600。去掉该项即恢复自动派生。

```ts
export default {
  primaryA: '#164B35',
  primaryB: '#00875A',
  overrides: { B600: '#006944' }
} satisfies {
  primaryA: string
  primaryB: string
  overrides?: Partial<Record<Override, string>>
}
```

1. 使用六位十六进制色。默认 A700 为 `#3C4175`，B500 为 `#414EE0`。仅调整其中一组时，另一组保持原样。旧项目换色前检查 overrides，手动值会保留。
2. 每组有 50、100、200、300、400、500、600、700、800、900 十档。定制组由 生成器（`build/theme/palette.mjs`）在 OKLCH 空间沿用默认色板的相对明度及色度比例，裁切到 sRGB，最后应用手动覆盖。A700、B500 不能在 overrides 重复设置。
3. 执行 `pnpm check:design`，在开发预览中检查侧栏白字、按钮各状态、选中底色和焦点环。白字对比度低于 4.5 或关键档位明度过近会提示，需人工复核。可调整主色或指定单档修正。错误配置会阻断打包，开发预览遇到无效值暂用默认色板。
4. 同一项目各环境使用相同配置。Vite 将色阶写入 HTML 头部，首屏加载环和挂载后的组件使用相同颜色。重新打包后发布。没有运行时换肤接口。启用了严格 CSP 的部署需为首屏内联样式配置相应许可。

## 变量与用途

| 用途 | 页面使用 | 来源 |
| --- | --- | --- |
| 结构面、主标题 | `--dczy-color-structure`、`c-structure` | A700 |
| 主操作、链接 | `--dczy-color-primary`、`c-primary` | B500 |
| 悬停、按下 | `--dczy-color-primary-hover / -active` | B600、B700 |
| 选中底、焦点外圈 | `--dczy-color-selected`、`--dczy-color-focus-ring` | B50、B100 |
| 卡片、页面、分隔、边框 | `--dczy-color-surface / -canvas / -divider / -border` | N0、N50、N200、N300 |
| 文字 | `--dczy-text-primary / -secondary / -tertiary / -inverse` | 固定规范（`src/styles/tokens/fixed.css`） |
| 禁用文字及底色 | `--dczy-color-disabled / -disabled-bg` | N400、N100 |
| 成功、警告、错误、信息 | `--dczy-success`、`--dczy-warning`、`--dczy-error`、`--dczy-info` | 各有 `-bg` 和 `-text`，不随品牌变色 |

固定规范跨项目共用。`--dczy-space-0` 至 `--dczy-space-12` 依次为 0、2、4、6、8、12、16、20、24、32、40、48、64px。`--dczy-radius-` 的 xs、sm、md、lg、xl、2xl、pill 对应 2、4、6、8、12、16、999px。同一页面尽量在三档内完成。`--dczy-elev-1/2/3` 分别用于轻微层次、下拉和浮层。

| 字体角色 | display | h1 | h2 | h3 | h4 | body-lg | body | body-sm | caption | label |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 字号 / 行高，px | 36/44 | 28/36 | 20/28 | 16/24 | 14/22 | 16/26 | 14/22 | 13/20 | 12/18 | 12/16 |

使用 `type-角色` 同时设置字号与行高。字重按标题层次选择。大号按钮专用 15px。正文使用系统中文无衬线字体，代码使用 `--dczy-font-mono`。

## 组件验收值

规范类按需添加到具体组件。未加类的 Element Plus 和 Tie PC 组件保留自身尺寸、变体和布局。优先保留页面已经传入的属性，尺寸有冲突时不套用对应类。

| 组件 | 用法与目标 |
| --- | --- |
| 按钮 | `dczy-button` 用于常规按钮，大、默认、小高 40/32/26px，圆角 4px。文字、圆形和胶囊按钮保留专用形态 |
| 输入和选择 | `dczy-field` 提供 B500 边框、3px B100 聚焦外圈和错误环。默认 32px 高、4px 圆角。字段宽度由页面布局决定 |
| 表格 | `dczy-table` 使用 N50 表头高 40px、单行 52px、N200 分隔线和 8px 外角。可加 `dczy-density-compact` 或 `dczy-density-relaxed` 切换为 48px 或 56px。多行内容允许撑开 |
| 查询列表 | DLayout 加 `dczy-list` 调整查询和重置配色，表格通过 `:table-attrs="{ class: 'dczy-table' }"` 单独启用 |
| 标签和卡片 | `dczy-tag` 默认高 22px、胶囊圆角。大、小标签保留原尺寸。`dczy-card` 内边距 20px、圆角 8px |
| 反馈 | `dczy-alert` 用于带色条的浅色常驻提醒。短反馈可使用 2 秒 Message |
| 浮层 | ElDialog 可加 `class="dczy-dialog" modal-class="dczy-mask"` 采用 12px 圆角、三级阴影和 45% 遮罩。宽度由组件 `width` 或原生默认值决定。新页面可按内容选 380、560、720、760px，保留百分比、自定义宽度和全屏能力 |

## 基线维护

样式入口（`src/styles/entry.ts`）依次加载 Element Plus、Tie PC、固定变量、语义映射（`src/styles/var.css`）、全局 Less 和 UnoCSS。Element Plus 适配（`src/styles/adapters/element-plus.less`）只在根节点映射颜色与字体族，便于挂到 body 的弹层继承主题。组件局部样式必须显式启用。不要全局覆盖 Dialog、MessageBox、表单、分页、表格的尺寸或定位。Tie PC 适配（`src/styles/adapters/tie-pc.less`）只作用于带规范类的查询区。项目专用颜色可直接写在局部样式中。

仅开启浅色。useTheme（`src/hooks/useTheme.ts`）负责根节点模式，旧暗色偏好被忽略，布局与折叠继续持久化。未来增加模式时扩充语义映射、模式选择和整套组件验收，保持业务代码与模式解耦。
