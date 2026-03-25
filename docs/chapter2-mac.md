# Mac 安装指南

## 准备工作

1. 确保电脑是 macOS 10.15 或以上
2. 需要安装 **Node.js**

---

## 步骤一：安装 Node.js

打开终端（`Command + Space`，搜索"终端"）：

```bash
# 推荐用 Homebrew 安装
brew install node
```

> 如果没有 Homebrew，先安装：
> ```bash
> /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
> ```

---

## 步骤二：安装 OpenClaw

```bash
npm install -g openclaw
```

---

## 步骤三：初始化配置

```bash
openclaw setup
```

### 配置模型（关键步骤 ⚠️）

```
1. 选择模型供应商
   > 请输入对应数字：1) OpenAI  2) Anthropic  3) MiniMax  4) 其他

2. 输入 API Key
   > 粘贴你的 API Key

3. 选择模型版本
   > 推荐：gpt-4o / claude-3-5-sonnet / MiniMax-M2.5
```

> [!tip]
> **国内用户建议选 MiniMax**，速度最快、国内网络直连稳定

---

## 步骤四：申请 MiniMax API Key（推荐国内用户）

### 1. 注册账号

1. 打开 [MiniMax 开放平台](https://platform.minimax.io/)
2. 点击「开始使用」→ 用微信或手机号注册
3. 完成实名认证

### 2. 领取免费额度

- 新用户送 **500 万 token**

### 3. 创建 API Key

1. 登录后进入「API Keys」
2. 点击「创建 API Key」
3. 复制 Key

### 4. 在 OpenClaw 中配置

回到终端，输入 **3** 选择 MiniMax，粘贴 Key 搞定！

---

## 步骤五：验证安装

```bash
openclaw --version
```

---

## 常见问题

- **Q: 提示 command not found？** → 重启终端或运行 `source ~/.zshrc`
- **Q: 权限报错？** → 加上 `sudo`：`sudo npm install -g openclaw`
- **Q: API Key 报错？** → 检查 Key 是否正确，是否有余额

---

## 下一章

[常见问题解答 →](/chapter3)
