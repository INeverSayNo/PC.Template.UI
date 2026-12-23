---
name: dczy-pc-style
description: 为采用 DCZY PC 基线的 Vue 3、Element Plus 和 Tie PC 页面生成或调整 CSS。适用于新页面、表单、查询列表、弹窗和局部样式修正。保留业务配色、组件参数及交互。
---

# DCZY PC 页面样式

只修改用户要求的页面和局部样式。保留原有数据、权限、事件、校验、加载与失败反馈。已有页面先核对当前组件的 props 和样式，避免全局覆盖。

## 按需参考

以下链接均从本 Skill 目录解析。只打开与当前任务相关的文件。

- 颜色、字号、间距、组件尺寸与换色请看 [视觉规范](references/design-system.md)。
- 局部 CSS、手写颜色与检查规则请看 [样式正反例](references/style-guide.md)。
- 选组件、查询列表、编辑和详情请看 [组件指南](references/component-guide.md) 和 [Vue 示例](assets/preview/Preview.vue)。
- 需要核对效果时查看 [列表](assets/screenshots/list.png)、[表单校验](assets/screenshots/validation.png)、[业务弹窗](assets/screenshots/form.png)。升级基线时查看 [验收记录](references/baseline-verification.md)。

生成代码时沿用目标项目中实际可用的变量、组件和参数。示例依赖 DCZY PC 基线，模拟数据仅用于预览。

## 选择样式

- 结构面和主标题用 `c-structure` 或 `var(--dczy-color-structure)`，主操作、选中和焦点使用交互色。页面底用 `bg-canvas`，内容面用 `bg-surface`。状态用 success、warning、error、info，配合可读文字。允许业务指定的固定色、图表色、渐变和 UnoCSS 颜色。换项目主题只改 `src/config/theme.ts`。
- 标题用 `type-h2` 或 `type-h3`，正文用 `type-body`，辅助说明用 `type-body-sm`。常用间距 `--dczy-space-4/5/6/7/8` 分别为 8/12/16/20/24px。局部布局用 Flex、Grid、UnoCSS 或 scoped 样式。
- 一个操作区保留一个主要动作。行内操作用文字按钮，危险操作使用危险色。使用基础组件的属性解决大小、禁用、圆形和全屏等需求。不要改写全局 `.el-*`、`--el-*` 或基线变量，不用 `!important` 强制适配。

## 应用到组件

按用途给具体组件加下列类。已有尺寸或特殊变体与规范类冲突时，优先保留明确需求。不要给整个页面套通用的组件覆盖。

| 需求 | 写法 |
| --- | --- |
| 主要操作 | `<el-button class="dczy-button" type="primary">保存</el-button>`，大/默认/小用 size，目标 40/32/26px |
| 表单 | 表单标签在上，字段加 `dczy-field` 启用焦点和错误环。查询区根据可用空间在局部设置宽度 |
| 查询列表 | 优先用 `<DLayout class="dczy-list" :table-attrs="{ class: 'dczy-table' }">`，配合 `#queryform`、`#operate`。站点选择复用 `DStationAddressSelect` |
| 普通表格 | `<el-table class="dczy-table">`，表头 40px、单行 52px。可加 `dczy-density-compact` 或 `dczy-density-relaxed` |
| 状态与容器 | `dczy-tag` 用于 22px 胶囊标签，`dczy-card` 用于 20px 内边距和 8px 圆角，`dczy-alert` 用于常驻提示 |
| 弹窗 | 需要规范外观时用 `class="dczy-dialog" modal-class="dczy-mask"`。宽度由组件 `width` 决定，已有宽度、百分比和全屏优先保留。新弹窗按内容可选 380/560/720/760px，无明确要求时沿用组件默认值 |

提交结果前核对长文本、空数据、键盘焦点和弹层。项目提供 `pnpm check:design` 时运行检查，说明未验证的状态。
