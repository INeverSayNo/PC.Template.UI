# 组件选用与页面验收

| 需求 | 首选实现 | 示例 |
| --- | --- | --- |
| 查询、结果表格与分页 | `@dczy/tie-pc` 的 `DLayout` | [离线站点列表](../assets/preview/Preview.vue) |
| 站点选择、地图、上传 | `DStationAddressSelect`、`DMapSelect`、`DUploadImage` | 业务编辑表单（`src/views/demo/components/editForm.vue`） |
| 业务弹窗、详情 | `DComDialog`、`DLayout` 的详情插槽 | 业务列表（`src/views/demo/index.vue`） |
| 一般表单、卡片、按钮、弹层与反馈 | Element Plus | [免登录预览](../assets/preview/index.html) |
| 特有页面结构 | 组合以上组件，局部使用 Grid、Flex 或 UnoCSS | 登录页（`src/views/Login/Login.vue`） |

以上业务源码路径相对于目标项目根目录，供保留了对应模块的项目参考。完整的模拟列表和弹窗示例随本 Skill 提供。

## 查询列表

1. 优先复用 DLayout 的查询、重置、表格和分页，不重复渲染工具条。传入 `columns`、`query-data`、`table-data`、`total`、`page-size`、`loading`，监听 `query`、`query-reset`、`page-change`。名称和参数以当前安装的类型和实际示例为准。
2. `#queryform` 放字段，`#querybutton` 放次级动作，`#customColumn` 放业务列，`#operate="{ row }"` 放文字操作。需要复用内置详情时参照示例中的 `#detailsExtented`，保留组件库现有拼写。
3. 编辑查询条件不立即改表格。查询和重置回到第 1 页。查询为主要操作，重置和新增为次级操作，危险色仅用于危险操作。用 `<el-button link type="primary">详情</el-button>` 展示行内入口。
4. 表单尽量使用顶部标签，关联 prop 与校验规则。错误紧随字段并提供文字。列表查询区遵循 DLayout 的行内布局。弹窗内容过长时保留可滚动内容区和可访问的操作区。
5. 提示长期有效时用 `el-alert`，成功等短反馈用 `ElMessage`。空数据、加载和请求失败应可区分，失败后保留重试路径。禁用操作不可只靠降低透明度来实现。

## 本地预览与多工具验证

在包含本 Skill 的 PC 基线中启动 `pnpm dev`，打开 [/design-preview.html](http://localhost:8001/design-preview.html)，若端口变化以终端为准。使用模拟数据，无需登录。只供开发验收，生产构建和菜单均不增加入口。真实接口、权限、地图和上传仍需到已配置环境验证。

用 AI 生成时，直接描述需求，或调用 [PC 样式 Skill](../SKILL.md)。不支持 Skill 的工具可直接引用该文件。

> $dczy-pc-style 实现带站点名称和状态筛选、查询重置、状态标签、分页和详情弹窗的站点列表。使用模拟数据，展示空数据和加载状态。保留已有宽度和业务颜色。

核对 DLayout 复用情况、主次操作、长文本和弹层。普通组件保留原生尺寸，设计尺寸按需应用。具体用法参见 [组件验收值](design-system.md#组件验收值)。
