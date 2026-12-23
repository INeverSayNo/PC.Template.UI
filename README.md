# PC 管理端模板

基于 Vue 3、TypeScript 和 Vite 构建的 PC 端管理系统模板，适用于资源管理、业务管理等后台应用场景。

项目已集成登录认证、菜单与权限管理、请求封装、状态管理、通用业务组件、监控能力以及多环境构建配置，可在此基础上快速开发业务页面。

## 用 AI 生成页面

直接描述页面需求即可。AGENTS.md 是供支持项目指令的 AI 读取的说明，开发人员无需执行它。也可以直接调用 [PC 样式 Skill](.agents/skills/dczy-pc-style/SKILL.md)。

> $dczy-pc-style 生成订单列表，包含查询、重置、状态标签和详情弹窗。保留已有弹窗宽度和业务配色。

工具不支持 Skill 时，直接引用 `SKILL.md`，按需附上同目录的规范和示例。整个 Skill 位于 `.agents/skills/dczy-pc-style/`，复制或分发时请保留完整目录。

| 需要查看的内容 | Skill 内的文件 |
| --- | --- |
| 视觉规范与换色 | [design-system.md](.agents/skills/dczy-pc-style/references/design-system.md) |
| 样式示例及检查边界 | [style-guide.md](.agents/skills/dczy-pc-style/references/style-guide.md) |
| 组件选用 | [component-guide.md](.agents/skills/dczy-pc-style/references/component-guide.md) |
| 查询、分页和弹窗 | [Preview.vue](.agents/skills/dczy-pc-style/assets/preview/Preview.vue) |
| 验收记录、截图与升级 | [baseline-verification.md](.agents/skills/dczy-pc-style/references/baseline-verification.md) |

## 新项目样式接入

1. 使用能访问 `@dczy/*` 私有包的源安装锁定依赖。保留 `src/styles/`、`build/theme/`、`scripts/` 和 `tests/`。需要项目级 AI 指引及开发预览时，一并复制 [AGENTS.md](AGENTS.md) 和隐藏目录 `.agents/skills/dczy-pc-style/`。
2. 在 [src/config/theme.ts](src/config/theme.ts) 修改结构色 primaryA 和交互色 primaryB。允许手写业务颜色。通用界面优先复用主题变量，组件尺寸按需启用。
3. 执行 `pnpm dev`，打开 [免登录样式预览](http://localhost:8001/design-preview.html)，端口以终端为准。预览需要本项目的 Vue、Element Plus、Tie PC 和样式入口。业务打包无需 Skill，产物不包含示例和截图。
4. 执行 `pnpm check:design` 后按目标环境打包。开发时终端提示，三种打包均强制检查业务源码，不依赖 Git、SVN 钩子或流水线。

## 技术栈

| 技术         | 用途                             |
| ------------ | -------------------------------- |
| Vue 3        | 前端视图层与组件开发             |
| TypeScript   | 类型安全与工程化开发             |
| Vite         | 本地开发与构建工具               |
| Element Plus | 基础 UI 组件库                   |
| UnoCSS       | 原子化 CSS 工具                  |
| Vue Router   | 前端路由管理，当前使用 Hash 路由 |
| Pinia        | 全局状态管理                     |
| VueUse       | Vue 组合式工具集合               |

### 重要依赖

- `@dczy/tie-tools`：提供请求基类、请求类型和项目通用工具。
- `@dczy/tie-pc`：提供业务侧 UI 插件及相关 PC 端能力。
- `@dczy/tie-monitor`：接入前端监控和异常上报能力。
- `@vueuse/core`：提供 Vue 组合式工具，例如窗口尺寸监听等。
- `pinia`：管理用户、权限、字典、组织用户和标签页等全局状态。
- `pinia-plugin-persistedstate`：提供 Store 持久化能力，用户会话中的部分信息会保存到 `sessionStorage`。
- `echarts`：用于数据可视化图表。

## 目录概览

```text
public/       静态资源及运行时配置
src/api/      业务接口封装
src/auth/     登录认证与会话处理
src/components/ 通用业务组件
src/config/   应用配置
src/request/  请求封装及运行时配置加载
src/router/   路由定义与权限路由
src/store/    Pinia 状态管理
src/views/    页面视图
scripts/      迁移边界等工程检查脚本
```

## 环境要求

项目使用 `pnpm` 作为包管理工具，请勿在同一项目中混用 `npm`、`yarn` 和 `pnpm`。

- Node.js：建议使用 Node.js 24 LTS。项目声明支持 Node.js 20.19+、22.13+ 或 24+，但部分锁定的工程工具要求更高的 Node.js 22 版本，具体以实际安装结果为准。
- pnpm：以 `package.json` 中的 `packageManager` 为准，目前为 `pnpm@9.15.3`。


## 安装依赖

在项目根目录执行：

```bash
pnpm install
```

安装过程中如果提示无法获取 `@dczy` 相关依赖，请确认当前环境已具备对应私有依赖仓库的访问权限。

## 本地运行

```bash
# 默认开发环境
pnpm dev

# 使用生产模式配置启动开发服务
pnpm dev:pro
```

开发服务器默认端口为 `8001`。如果端口已被占用，Vite 可能自动使用其他可用端口。

`dev`、`dev:pro` 会分别加载对应的 Vite 环境模式。`pro` 模式下，菜单和权限可能根据后端返回结果生成动态路由，因此两种模式的页面和菜单行为可能不同。

## 构建与预览

```bash
# 开发环境构建，默认输出到 dist-dev
pnpm build:dev

# 测试环境构建，默认输出到 dist-test
pnpm build:test

# 生产环境构建，默认输出到 dist-pro
pnpm build:pro

# 预览已有的生产构建产物
pnpm preview
```

项目没有通用的 `pnpm build` 脚本，请根据目标环境选择对应命令。`pnpm preview` 只负责预览已经生成的产物，不是生产环境服务器。

构建输出目录由各环境配置中的 `VITE_OUT_DIR` 决定，部署时请将对应目录下的全部文件发布到 Web 服务器。

## 环境配置

项目通过 Vite mode 区分开发、测试和生产环境，相关文件包括：

- `.env.dev`
- `.env.test`
- `.env.pro`

常见变量包括：

| 变量                 | 说明                                             |
| -------------------- | ------------------------------------------------ |
| `VITE_ENV_TYPE`      | 选择运行时配置中的环境分支，也会影响部分权限逻辑 |
| `VITE_BASE_PATH`     | 静态资源公共基础路径                             |
| `VITE_OUT_DIR`       | 构建输出目录                                     |
| `VITE_APP_TITLE`     | 应用标题                                         |
| `VITE_SOURCEMAP`     | 是否生成 sourcemap                               |
| `VITE_USE_CSS_SPLIT` | 是否启用 CSS 分割                                |

环境文件属于构建期配置。修改后通常需要重新启动开发服务或重新构建，不能用它们替代部署后的运行时配置。

## `public/config.json` 运行时配置

`public/config.json` 是应用启动所需的重要运行时配置文件，部署时不能遗漏。

### 加载方式

应用初始化阶段会从当前站点根路径请求：

```text
/config.json
```

配置会在应用挂载前加载，并根据 `VITE_ENV_TYPE` 选择 `dev`、`test` 或 `pro` 分支。如果请求失败、JSON 格式错误或当前环境缺少必要配置，应用可能无法正常启动。

Vite 构建时会将 `public` 目录中的文件原样复制到构建产物根目录，因此构建完成后应确认以下文件实际存在：

```text
dist-*/config.json
```

### 主要配置内容

`config.json` 中的字段主要用于配置：

- `applicationId`：应用标识，用于获取应用菜单等信息。
- `auth.clientId`、`auth.clientSecret`：登录及关联账号切换所需的认证参数。
- `base_url`、`gateway_url`、`login_url`、`abpBase_url`：业务接口、网关、登录服务和权限接口地址。
- `file_url`、`getfile_url`、`view_url`：文件上传、获取和预览相关地址。
- `trace_url`：监控数据上报地址。
- `useCrypto`、`cryptoType`：部分请求及业务插件使用的加密配置。
- `system_config`：系统级运行配置。

实际字段以当前配置类型和业务接口实现为准。配置文件中的部分字段可能由其他业务模块使用，不能因为当前页面暂未使用就随意删除。

### 修改运行时配置

对于已经接入运行时配置的接口地址和运行参数，可以直接修改部署产物中的 `config.json`，刷新页面后生效，通常不需要重新打包。

但运行时配置不能替代以下构建期内容：

- Vite 的 `base` 和静态资源路径。
- 已编译的环境模式和前端代码逻辑。
- 路由、组件及权限代码。

浏览器可以直接访问该文件，因此其中的认证字段不具备真正的服务端保密能力，不要在其中放置必须保密的服务端密钥或其他敏感信息。部署后还需检查 CDN、代理缓存，避免旧配置被缓存。

## 部署注意事项

1. 当前项目使用 Hash 路由，部署服务器无需为每个前端路由配置 History fallback。
2. 如果部署到子目录，需要正确设置 `VITE_BASE_PATH`，并确保静态资源路径与实际访问路径一致。
3. 即使部署到子目录，应用默认仍从站点根路径 `/config.json` 加载运行时配置，需要为该路径提供正确的 JSON 文件，不能被 SPA fallback 返回成 HTML。
4. 开发环境中的 `/api` 代理只用于本地开发，生产环境需要自行保证网关可访问，并处理跨域、HTTPS 和反向代理配置。
5. 发布构建产物时，除静态资源外必须一并发布 `config.json`。

## 常用工程检查

```bash
# TypeScript 类型检查
pnpm typecheck

# 执行测试
pnpm test

# 迁移检查和 Oxlint
pnpm lint

# Prettier 格式检查
pnpm format:check

# Stylelint 样式检查
pnpm style:check
```

构建命令会自动执行设计规范检查。上述类型、测试、Lint、格式及 Stylelint 检查需单独运行。提交代码前建议至少执行类型检查、Lint 和格式检查，并根据改动范围执行测试。

## 其他命令

```bash
# 清理构建产物及缓存
pnpm clean

# 仅清理缓存
pnpm clean:cache

# 自动修复 Oxlint 问题
pnpm lint:fix

# 自动修复样式问题
pnpm lint:style

# 自动格式化文件
pnpm lint:format
```
