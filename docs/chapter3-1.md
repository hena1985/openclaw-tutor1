# 3.1 安装问题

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

## 下一节

>[!tip]
> 下一节我们将解答配置相关问题

[3.2 配置问题 →](/chapter3-2)
