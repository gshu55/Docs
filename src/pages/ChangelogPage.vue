<template>
  <div class="changelog-page">
    <h1 class="doc-title">📋 版本日志</h1>
    <p class="doc-subtitle">UI 设计文档站点的更新记录与版本迭代</p>

    <!-- Git 工作流说明 -->
    <div class="doc-section">
      <h2 class="doc-section-title">🛠️ 项目维护规范</h2>
      <div class="doc-card workflow-card">
        <h3 class="doc-card-title">Git 工作流要求</h3>
        <p class="workflow-text">
          本项目源码托管于 <strong>GitHub</strong>，远程仓库地址为
          <a href="https://github.com/gshu55/Docs.git" target="_blank" rel="noopener">https://github.com/gshu55/Docs.git</a>。
          为保证版本可追溯、变更可回滚，所有更新必须遵循以下流程：
        </p>
        
        <ol class="workflow-list">
          <li>
            <strong>先提交，后改动：</strong>
            每次修改文件前，必须先将当前工作区提交到 Git，确保上一个版本是干净的。
          </li>
          <li>
            <strong>提交信息规范：</strong>
            使用语义化前缀，如 <code>feat:</code> 新功能、<code>fix:</code> 修复、<code>docs:</code> 文档、<code>style:</code> 样式、<code>refactor:</code> 重构。
          </li>
          <li>
            <strong>分步提交：</strong>
            多个独立改动应分多次提交，避免一个 commit 包含不相关的变更。
          </li>
          <li>
            <strong>构建后部署：</strong>
            每次改动完成后执行 <code>npm run build</code>，确认无报错后再将 <code>dist/</code> 部署到 <code>/var/www/glassmorphism-ui/</code>。
          </li>
          <li>
            <strong>同步更新日志：</strong>
            每次版本迭代同步更新本页面，记录变更内容。
          </li>
        </ol>

        <div class="workflow-commands">
          <div class="workflow-command-title">常用命令</div>
          <pre><code># 1. 提交当前改动
git add .
git commit -m "feat: xxx"

# 2. 拉取最新代码（避免冲突）
git pull origin main

# 3. 推送改动到 GitHub
git push origin main

# 4. 构建并部署
cd /userdata/projects/ui-design-docs
npm run build
sudo cp -r dist/* /var/www/glassmorphism-ui/</code></pre>
        </div>
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">🚀 最新版本</h2>
      <div class="doc-card version-card">
        <div class="version-header">
          <span class="version-tag">v1.1.0</span>
          <span class="version-date">2026-06-08</span>
        </div>
        <ul class="version-list">
          <li>🎨 13 个设计主题统一为 16 个基础组件（Card/Button/Input/Select/Checkbox/Radio/Switch/Badge/Alert/Tooltip/Modal/Avatar/Progress/Skeleton/Tabs/Dropdown）</li>
          <li>🧭 左侧菜单重构为三级折叠菜单，支持 Light/Dark/柔和/个性风格分组</li>
          <li>⚡ 新增性能优化专题页面，涵盖加载/渲染/JS/网络/框架等 16 个优化方向</li>
          <li>📖 补齐技术文档：开发规范、设计令牌、版本日志</li>
          <li>✨ 美化全局滚动条和侧边栏滚动条</li>
          <li>🔍 新增全局搜索功能（Command Palette + Ctrl/Cmd + K 快捷键）</li>
        </ul>
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">📦 历史版本</h2>

      <div class="doc-card version-card">
        <div class="version-header">
          <span class="version-tag">v1.0.1</span>
          <span class="version-date">2026-06-08</span>
        </div>
        <ul class="version-list">
          <li>🎨 设计主题组件描述统一为 6 个基础组件</li>
          <li>🔧 修复滚动条样式和部署权限问题</li>
        </ul>
      </div>

      <div class="doc-card version-card">
        <div class="version-header">
          <span class="version-tag">v1.0.0</span>
          <span class="version-date">2026-06-08</span>
        </div>
        <ul class="version-list">
          <li>🚀 项目初始上线，基于 Vite + Vue3 + TypeScript</li>
          <li>🎨 集成 13 个设计主题文档</li>
          <li>📐 布局/动画/特效/交互/SVG 技术专题</li>
          <li>📝 组件封装提示词指南</li>
          <li>🌐 部署至 nginx 端口 38653</li>
        </ul>
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">🗺️ 路线图</h2>
      <div class="doc-card">
        <ul class="version-list">
          <li>🔜 v1.2.0 — 添加组件在线预览和代码复制功能</li>
          <li>🔜 v1.3.0 — 支持主题一键切换和 CSS 变量实时编辑</li>
          <li>🔜 v2.0.0 — 增加更多设计主题和交互案例</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.version-card {
  margin-bottom: 16px;
}

.version-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.version-tag {
  background: rgba(88, 166, 255, 0.15);
  color: #58a6ff;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
}

.version-date {
  color: #8b949e;
  font-size: 0.85rem;
}

.version-list {
  padding-left: 20px;
}

.version-list li {
  margin-bottom: 8px;
  color: #c9d1d9;
  line-height: 1.6;
}

.version-list li:last-child {
  margin-bottom: 0;
}
</style>
