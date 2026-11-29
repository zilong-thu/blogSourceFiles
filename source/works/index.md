---
title: Works · 小工具
date: 2026-11-29 12:00:00
comments: false
sidebar:
---

<style>
.works-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px; margin-top: 1em; }
.works-card { display: block; padding: 16px 18px; border: 1px solid #e5e5e5; border-radius: 8px; color: inherit !important; text-decoration: none !important; transition: box-shadow .15s, transform .15s; }
.works-card:hover { box-shadow: 0 4px 14px rgba(0,0,0,.08); transform: translateY(-2px); }
.works-card h3 { margin: 0 0 6px; font-size: 1.1em; }
.works-card p { margin: 0; color: #888; font-size: .9em; }
</style>

一些自己写的、纯前端的小工具，打开即用。

<div class="works-grid">
  <a class="works-card" href="/works/diet/">
    <h3>🥗 饮食计算器</h3>
    <p>每日 2000 kcal：两餐不同吃法的营养、重量分布和成本。</p>
  </a>
</div>

<!--
新增一个工具：
1. 在 source/works/ 下新建目录，如 source/works/foo/，放 index.html 及其 js/css（原样输出，不经 Hexo 渲染）
2. 在上面的 works-grid 里加一张卡片，href="/works/foo/"
-->
