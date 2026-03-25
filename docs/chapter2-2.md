# 2.2 Windows 安装指南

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

---

## 下一节

>[!tip]
> 下一节我们将教你如何申请 MiniMax API Key

[2.3 申请 MiniMax API Key →](/chapter2-3)
