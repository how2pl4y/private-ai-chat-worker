# Private AI Chat

部署在 Cloudflare Workers 上的私人 AI 聊天。

浏览器只与 Worker 通信，API Key 不暴露给前端。

## 功能

- 1017K 统一通行证登录，admin / user 共用同一份聊天记录
- admin 可按权限删除单条或全部聊天，user 可阅读和发送消息
- 多轮对话、Markdown、代码高亮、流式输出
- 侧边栏收起 / 展开
- 每句思考时间与会话累计
- Token 消耗统计（单句 + 会话）
- 上下文占用进度条与自动压缩
- 推理模型思维链可展开查看
- 聊天历史保存（R2）

## 1017K 认证与权限

认证中心：https://key.10171017.xyz

| 服务登记 | 值 |
|------|------|
| APP_ID | private-ai-chat |
| 应用名称 | Chat1017 |
| 正式地址 | https://ai.10171017.xyz/ |
| 回调地址 | https://ai.10171017.xyz/auth/callback |

使用同一版本的 1017K 服务端 SDK、类型声明及浏览器账号组件。认证由 `AUTH` Service Binding 调用 `1017-key` Worker 的 `AuthService` 入口。

### 业务权限

中心应用角色和以下权限需显式授予。聊天历史仍为共享工作区，所有拥有读取权限的授权账号都能读取该工作区。

| 角色 | 权限 |
|------|------|
| user | chat.read,chat.send |
| admin | chat.read,chat.send,chat.delete,chat.clear |

| 路由与操作 | 服务端校验 |
|------|------|
| GET /、GET /login、GET /signed-out、静态账号组件 | 公开入口 |
| /auth/* | 由 SDK 处理认证、会话、CSRF 和注销 |
| GET /chat、GET /api/security、GET /api/chats、GET /api/chats/:id | admin 或 user + chat.read |
| POST /api/chat（含编辑与重发、SSE） | admin 或 user + chat.send + CSRF |
| DELETE /api/chats/:id | admin + chat.delete + CSRF |
| DELETE /api/chats | admin + chat.clear + CSRF |

### Cloudflare 配置

`wrangler.jsonc` 已声明生产环境的 APP_ID、APP_ORIGIN、AUTH_ORIGIN、AUTH 服务绑定、静态资源和 CHAT_R2 聊天存储。

在 Worker 的 Variables and Secrets 中设置：

| Secret | 说明 |
|------|------|
| APP_SECRET | 与认证中心应用登记匹配的 32 字节随机 base64url 密钥 |
| TX_SECRET | 独立生成的 32 字节随机 base64url 密钥，用于登录事务及 CSRF |
| SILICONFLOW_API_KEY | SiliconFlow API Key |

密钥由 Cloudflare 管理。旧登录 KV 和四个本地账号凭据在迁移后清理。

## 本地运行和验证

安装依赖并运行类型检查：

```bash
npm install
npm run typecheck
```

SDK 强制匹配可信 HTTPS origin。本地认证调试需要配置独立的测试应用、HTTPS origin、匹配的密钥及认证服务绑定；生产认证配置由 `wrangler.jsonc` 提供。

## 部署

```bash
npm run deploy
```

也可通过 Cloudflare GitHub 集成：Import repository 后自动构建部署。Secrets 在 Dashboard 设置一次即可。

## 模型

| 用途 | 模型 |
|------|------|
| 聊天（快速） | `deepseek-ai/DeepSeek-V3.2` |
| 聊天（推理） | `deepseek-ai/DeepSeek-R1` |
| 标题概括 | `Qwen/Qwen3.5-9B` |
| 上下文压缩 | `Qwen/Qwen3.5-35B-A3B` |

## AI

100% AI Generated
