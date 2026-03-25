# 第三章：常见问题

## Q1: 安装时提示"npm 不是内部命令"？

**原因**：Node.js 没装好或者没有配置环境变量

**解决**：
1. 重新下载 Node.js LTS 版
2. 安装时记得勾选「Add to PATH」选项
3. 安装完成后重启终端

---

## Q2: 安装很慢或卡住？

**原因**： npm 官方源在国内访问慢

**解决**：换淘宝镜像源

```bash
# 换源
npm config set registry https://registry.npmmirror.com

# 重新安装
npm install -g openclaw
```

---

## Q3: 安装成功但运行报错？

**常见原因及解决**：

| 错误 | 解决方法 |
|:---|:---|
| 权限不够 | 用管理员身份运行终端（Windows）或加 `sudo`（Mac）|
| 缺少依赖 | 运行 `npm install` |
| 模型未配置 | 运行 `openclaw setup` 重新配置 |

---

## Q4: 如何更新 OpenClaw？

```bash
npm update -g openclaw
```

---

## Q5: MiniMax 额度用完了怎么办？

1. 登录 [MiniMax 开放平台](https://platform.minimax.io/)
2. 进入「余额充值」
3. 选择套餐充值（首次充值有优惠）

---

## Q6: 怎么知道安装成功了？

运行以下命令：

```bash
openclaw --version
```

如果看到版本号（如 `OpenClaw 2026.3.2`），说明安装成功 ✅

---

## Q7: 想卸载 OpenClaw 怎么办？

```bash
npm uninstall -g openclaw
```

---

## 🎉 恭喜完成！

现在你已经掌握了 OpenClaw 的安装，接下来可以：

- 📚 查看 [OpenClaw 官方文档](https://docs.openclaw.ai)
- 🎯 配置你的第一个技能
- 💬 找我帮你定制工作流

有任何问题随时回来问我！
