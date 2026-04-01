# OpenCode Feishu (Lark) Bridge 🚀

本项目提供了一键将 [OpenCode](https://opencode.ai/) (OhMyOpenCode) 接入**飞书 (Lark)** 的完整解决方案。
通过底层 WebSocket 长连接，你可以直接在飞书客户端中与 OpenCode 代理进行对话、代码编写和任务执行，获得原生的 ChatOps 体验！

## ✨ 核心特性
* 🔌 **无缝接入**：抛弃繁琐的 Webhook 和内网穿透（localtunnel/ngrok），原生 WebSocket 长连接直达本地 OpenCode 引擎。
* 🧠 **全模型支持**：支持 Gemini 3 Pro/Flash, Claude Sonnet 等所有 OpenCode 挂载的大模型。
* 🔒 **安全脱敏**：配置文件本地隔离，代码仓库不包含任何真实密钥。

## 🛠️ 安装与配置

### 1. 克隆代码并安装依赖
```bash
git clone <你的仓库地址>
cd opencode-feishu-bridge
npm install
```

### 2. 配置飞书应用 (Feishu Developer Console)
1. 前往 [飞书开放平台](https://open.feishu.cn/app) 创建“企业自建应用”。
2. **开启能力**：左侧菜单栏「添加应用能力」-> 开启「机器人」。
3. **事件订阅**：
   - 「订阅方式」选择 👉 **使用长连接接收事件**。
   - 「添加事件」勾选：`接收消息 (im.message.receive_v1)`。
4. **权限申请**（权限管理栏）：
   - `获取与发送单聊、群组消息` (im:message)
   - `以应用的身份发消息` (im:message:send_as_bot)
   - `获取群组信息` (im:chat)
   - `获取用户发给机器人的单聊消息` (im:message:readonly)
   - `获取用户基本信息` (contact:user.base:readonly)
5. **发布版本**：进入「版本管理与发布」，创建版本并提交发布。

### 3. 配置本地密钥
复制模板文件并填入你在飞书后台获取的凭证：
```bash
cp feishu.example.json feishu.json
```
将 `feishu.json` 放到 OpenCode 插件配置目录（通常是 `~/.config/opencode/plugins/feishu.json`）。

### 4. 注册插件到 OpenCode
运行项目提供的快捷注册脚本，将本项目的插件路径自动注入到 OpenCode 核心配置中：
```bash
npm run setup
```

## 🚀 启动
在终端中启动你的 OpenCode 引擎即可，它会自动连接到飞书服务器：
```bash
opencode
```
现在，打开飞书，向你的机器人发送一句“你好”，开始沉浸式的 AI 编程体验吧！
