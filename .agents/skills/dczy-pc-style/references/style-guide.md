# 页面样式与检查

[视觉规范](design-system.md)定义数值，[组件使用](component-guide.md)说明行为。优先通过组件属性与插槽实现功能，UnoCSS 负责布局和语义类，复杂局部布局用 scoped CSS 或 Less。

## 可以直接复用

```vue
<template>
  <section class="panel bg-surface">
    <h2 class="type-h2 c-structure">站点列表</h2>
    <el-button type="primary" @click="query">查询</el-button>
    <el-button @click="reset">重置</el-button>
  </section>
</template>

<style scoped>
  .panel {
    display: flex;
    align-items: center;
    gap: var(--dczy-space-4);
    padding: var(--dczy-space-7);
    border-radius: var(--dczy-radius-lg);
  }

  .panel h2 {
    margin-right: auto;
  }
</style>
```

动态状态可使用有限集合，如 `:class="failed ? 'c-error' : 'c-success'"`。若图表 API 只接受实际色值，用 `getComputedStyle(document.documentElement).getPropertyValue('--dczy-color-primary').trim()`。图区别业务分类时优先复用 `--dczy-aux-cyan` 等辅助色，附加图例和文字。

## 手写颜色

通用操作优先使用主题变量，让项目换色时按钮、链接与焦点一起变化。允许直接写入固定业务颜色，CSS、Less、Vue 属性与样式绑定、TSX 和 UnoCSS 颜色类均可使用。设计检查不会因为颜色值提示或阻止构建。项目主题配置仍使用六位十六进制色值。

```vue
<template>
  <span class="c-primary">查看详情</span>
  <span class="bg-[#fff3cd]" style="color: #805400">外部系统标识</span>
</template>
```

## 以下写法会被拦截

| 反例 | 修复 |
| --- | --- |
| `.page { --el-color-primary: var(--other) }` | 全项目配色改 theme.ts，通用映射交给适配层 |
| `font-size: 17px`、`rounded-[7px]` | 用 `type-h3`、`var(--dczy-radius-lg)` 等对应档位 |
| `.page .el-button { padding: 0 !important }` | 选合适的组件类型与尺寸，避免强制覆盖 |

## 自动检查边界

- `pnpm check:design` 检查主题值、应用入口 index.html 和 src 下所有受支持的源码，包含未被路由引用的文件。Vue 模板、样式块、CSS、Less、静态内联样式、可识别的 TS/TSX 样式对象和 UnoCSS 类按语法解析。普通业务字符串、注释、依赖和生成物不参与扫描。
- `pnpm dev` 启动全量检查，新增或修改文件后增量提示，查看终端的文件、行列、规则与建议。`pnpm build:dev`、`pnpm build:test`、`pnpm build:pro` 共享 Vite 的全量检查。确定违规、文件解析失败、检查器异常和无效主题会让打包失败。错误后以命令退出状态判断结果，旧 dist 目录不能证明本次成功。
- 非标准间距、可识别的动态样式和主题对比度属于复核提示。静态检查无法还原全部变量引用、运行时拼接、图表数据、外部资源和选择器优先级。需人工核对主次操作、焦点、对比度、长文本、错误和弹层。禁止用动态拼接规避检查。
- 开发与打包无须 Git、SVN 命令或服务端流水线。`prepare` 仅在存在 Git 元数据和 Husky 目录时尝试安装钩子。检查不会阻止直接提交，也无法防止人为删除构建插件、改用另一套打包脚本或发布旧产物。团队交付以标准打包命令成功为准。
- `pnpm style:check` 负责通用 Stylelint 规则，另行运行。设计检查不自动格式化或写回代码。

## 例外与升级

跨项目共用的固定样式与主题色板维护在 `src/styles/tokens/fixed.css`、`palette.json` 与项目配色配置。语义声明在 `var.css`，组件变量覆盖限定在两个适配文件。现有 `!important` 兼容范围如下。

| 文件 | 原因和复查条件 |
| --- | --- |
| `src/components/Menu/index.vue`、`src/layout/Layout.vue` | 菜单内联样式、弹出菜单与多级背景。升级 Element Plus 或更换布局时复查 |
| `src/App.vue` | 根布局和 NProgress。调整全局样式时复查 |
| `src/components/Gap/index.vue` | no-bg 透明状态。调整组件选择器时复查 |

新例外应记录文件、规则、用途、复查条件，并为 检查器（`scripts/design-check/rules.mjs`）增加正反测试。不要排除整个业务目录。同步基线时保留项目自身 theme.ts，逐项检查新增变量、旧别名、规则变化和依赖版本，执行 [验证清单](baseline-verification.md)。已复制的项目需主动同步。
