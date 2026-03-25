# Windows 安装指南

## 准备工作

1. 确保电脑是 Windows 10 或以上
2. 需要安装 **Node.js**（运行环境）

---

## 步骤一：安装 Node.js

1. 打开浏览器，访问 [nodejs.org](https://nodejs.org)
2. 下载 **LTS 长期支持版**（左侧按钮）
3. 运行安装包，全程点"下一步"完成

---

## 步骤二：安装 OpenClaw

打开终端（按 `Win + R`，输入 `cmd`，回车）：

```bash
npm install -g openclaw
```

---

## 步骤三：初始化配置

安装完成后，运行初始化命令：

```bash
openclaw setup
```

### 配置模型（关键步骤 ⚠️）

终端会引导你完成以下配置：

```
1. 选择模型供应商
   > 请输入对应数字：1) OpenAI  2) Anthropic  3) MiniMax  4) 其他

2. 输入 API Key
   > 粘贴你的 API Key（去对应官网申请）

3. 选择模型版本
   > 推荐：gpt-4o / claude-3-5-sonnet / MiniMax-M2.5
```

> [!tip]
> **国内用户建议选 MiniMax**（国产模型，速度快、稳定、国内可直接访问）
> - 推荐模型：**MiniMax-M2.5**（中文理解能力强，性价比高）
> - 适合场景：日常对话、代码生成、学习使用

---

## 步骤四：申请 MiniMax API Key（推荐国内用户）

如果你在国内，推荐使用 MiniMax，操作步骤超简单：

### 1. 注册账号

1. 打开 [MiniMax 开放平台](https://platform.minimax.io/)
2. 点击「开始使用」→ 用微信或手机号注册
3. 完成实名认证（只需几分钟）

### 2. 领取免费额度

- 新用户注册即送 **500 万 token**（够用很久）
- 首次充值还有优惠

### 3. 创建 API Key

1. 登录后进入「API Keys」页面
2. 点击「创建 API Key」
3. 复制生成的 Key（只会显示一次，记得保存）

### 4. 在 OpenClaw 中配置

回到终端，输入数字选择 **3) MiniMax**，然后粘贴你的 API Key 即可！

---

## 步骤五：验证安装

```bash
openclaw --version
```

看到版本号即表示成功 ✅

---

## 常见问题

- **Q: 提示 npm 不是内部命令？** → 重新安装 Node.js，勾选"Add to PATH"
- **Q: 卡在配置不动？** → 按 `Ctrl + C` 重新运行 `openclaw setup`
- **Q: API Key 报错？** → 检查 Key 是否正确，是否有余额
- **Q: MiniMax 额度用完了？** → 登录 platform.minimax.io 查看剩余额度

---

## 下一章

[常见问题解答 →](/chapter3)
