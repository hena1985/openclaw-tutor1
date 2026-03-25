---
layout: home

hero:
  name: "OpenClaw 小白安装教程"
  tagline: "什么安装 OpenClaw 要 500 块，简直抢钱！我来让你 5 分钟学会，怒省 500！！！！！"
  actions:
    - text: 🚀 开始学习
      link: /chapter1
      theme: brand
---

<div class="stats-container">
  <div class="stat-item">
    <span class="stat-number" id="user-count">105</span>
    <span class="stat-label">已学习用户</span>
  </div>
  <div class="stat-item">
    <span class="stat-number">3</span>
    <span class="stat-label">核心章节</span>
  </div>
  <div class="stat-item">
    <span class="stat-number">≈15</span>
    <span class="stat-label">预计学习时长(分钟)</span>
  </div>
</div>

---

## 核心章节

<div class="chapter-grid">
  <a href="/chapter1" class="chapter-card" onclick="incrementCounter()">
    <span class="chapter-num">01</span>
    <span class="chapter-title">认识 OpenClaw</span>
    <span class="chapter-desc">理解什么是 OpenClaw，它对你有什么用</span>
  </a>
  <a href="/chapter2" class="chapter-card" onclick="incrementCounter()">
    <span class="chapter-num">02</span>
    <span class="chapter-title">安装 OpenClaw</span>
    <span class="chapter-desc">手把手教你安装配置，win/Mac 都有</span>
  </a>
  <a href="/chapter3" class="chapter-card" onclick="incrementCounter()">
    <span class="chapter-num">03</span>
    <span class="chapter-title">常见问题</span>
    <span class="chapter-desc">覆盖安装中的坑，一站式解决</span>
  </a>
</div>

---

## 学习小贴士

> - 每个章节都可以独立学习，建议按顺序完成
> - 遇到不懂的术语，可以在群里问我
> - 章节末尾有常见问题解答，帮助巩固所学
> - "磨刀不误砍柴工，先看导览再学习，效率翻倍哦。"

<script>
document.addEventListener('DOMContentLoaded', function() {
  var countEl = document.getElementById('user-count');
  if (countEl) {
    var userCount = parseInt(countEl.textContent) || 105;
    document.querySelectorAll('.chapter-card, .action-button').forEach(function(el) {
      el.addEventListener('click', function() {
        userCount++;
        countEl.textContent = userCount;
      });
    });
  }
});
</script>
