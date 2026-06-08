<template>
  <div class="performance-page">
    <h1 class="doc-title">⚡ 性能优化</h1>
    <p class="doc-subtitle">前端性能全方位优化指南 — 从加载到渲染，从网络到内存</p>

    <!-- 性能指标概览 -->
    <div class="doc-section">
      <h2 class="doc-section-title">📊 核心性能指标</h2>
      <div class="metrics-grid">
        <div class="metric-card">
          <div class="metric-name">FCP</div>
          <div class="metric-desc">首次内容绘制</div>
          <div class="metric-target">目标 &lt; 1.8s</div>
        </div>
        <div class="metric-card">
          <div class="metric-name">LCP</div>
          <div class="metric-desc">最大内容绘制</div>
          <div class="metric-target">目标 &lt; 2.5s</div>
        </div>
        <div class="metric-card">
          <div class="metric-name">FID</div>
          <div class="metric-desc">首次输入延迟</div>
          <div class="metric-target">目标 &lt; 100ms</div>
        </div>
        <div class="metric-card">
          <div class="metric-name">CLS</div>
          <div class="metric-desc">累积布局偏移</div>
          <div class="metric-target">目标 &lt; 0.1</div>
        </div>
        <div class="metric-card">
          <div class="metric-name">TTFB</div>
          <div class="metric-desc">首字节时间</div>
          <div class="metric-target">目标 &lt; 600ms</div>
        </div>
        <div class="metric-card">
          <div class="metric-name">TBT</div>
          <div class="metric-desc">总阻塞时间</div>
          <div class="metric-target">目标 &lt; 200ms</div>
        </div>
      </div>
    </div>

    <!-- 加载性能 -->
    <div class="doc-section">
      <h2 class="doc-section-title">🚀 加载性能优化</h2>

      <div class="doc-card">
        <h3 class="doc-card-title">1. 资源体积优化</h3>
        <div class="problem-box">
          <strong>❌ 问题：</strong>JS/CSS 文件过大，首屏加载慢，用户等待时间长
        </div>
        <div class="solution-box">
          <strong>✅ 优化方案：</strong>
          <ul>
            <li><strong>代码分割（Code Splitting）：</strong>使用 Vite/Webpack 动态导入 <code>import()</code>，按路由懒加载组件</li>
            <li><strong>Tree Shaking：</strong>移除未使用的代码，只打包实际用到的模块</li>
            <li><strong>Gzip/Brotli 压缩：</strong>开启服务器压缩，减少传输体积 60-80%</li>
            <li><strong>移除 console/debug：</strong>生产环境自动清理调试代码</li>
            <li><strong>使用更小的库：</strong>dayjs 替代 moment，lodash-es 替代 lodash</li>
          </ul>
        </div>
      </div>

      <div class="doc-card">
        <h3 class="doc-card-title">2. 图片优化</h3>
        <div class="problem-box">
          <strong>❌ 问题：</strong>图片体积大、格式老旧、无响应式适配，占用大量带宽
        </div>
        <div class="solution-box">
          <strong>✅ 优化方案：</strong>
          <ul>
            <li><strong>WebP/AVIF 格式：</strong>相同质量下体积比 JPEG/PNG 小 25-50%</li>
            <li><strong>响应式图片：</strong>使用 <code>srcset</code> 和 <code>sizes</code> 适配不同屏幕密度</li>
            <li><strong>懒加载：</strong><code>loading="lazy"</code> 或 Intersection Observer 延迟加载视口外图片</li>
            <li><strong>图片 CDN：</strong>使用 Cloudinary/Imgix 自动裁剪、压缩、格式转换</li>
            <li><strong>SVG 替代：</strong>图标、Logo 使用 SVG，矢量无损缩放</li>
            <li><strong>精灵图/Sprite：</strong>小图标合并为一张图，减少 HTTP 请求</li>
          </ul>
        </div>
      </div>

      <div class="doc-card">
        <h3 class="doc-card-title">3. 缓存策略</h3>
        <div class="problem-box">
          <strong>❌ 问题：</strong>每次访问都重新下载资源，重复请求浪费带宽和时间
        </div>
        <div class="solution-box">
          <strong>✅ 优化方案：</strong>
          <ul>
            <li><strong>HTTP 缓存头：</strong><code>Cache-Control: max-age=31536000</code> 长期缓存静态资源</li>
            <li><strong>文件名哈希：</strong><code>app.a3f2b1c.js</code>，内容变化时 URL 变化，强制更新</li>
            <li><strong>Service Worker：</strong>离线缓存核心资源，实现秒开体验</li>
            <li><strong>LocalStorage/IndexedDB：</strong>缓存接口数据，减少重复请求</li>
            <li><strong>CDN 边缘缓存：</strong>利用 CDN 节点就近返回缓存内容</li>
          </ul>
        </div>
      </div>

      <div class="doc-card">
        <h3 class="doc-card-title">4. 预加载与预连接</h3>
        <div class="problem-box">
          <strong>❌ 问题：</strong>关键资源发现晚，浏览器被动等待，渲染被阻塞
        </div>
        <div class="solution-box">
          <strong>✅ 优化方案：</strong>
          <ul>
            <li><strong>DNS 预解析：</strong><code>&lt;link rel="dns-prefetch" href="//cdn.example.com"&gt;</code></li>
            <li><strong>预连接：</strong><code>&lt;link rel="preconnect" href="https://api.example.com"&gt;</code></li>
            <li><strong>预加载关键资源：</strong><code>&lt;link rel="preload" href="/critical.css" as="style"&gt;</code></li>
            <li><strong>预渲染下一页：</strong><code>&lt;link rel="prerender" href="/next-page"&gt;</code></li>
            <li><strong>模块预加载：</strong>Vite <code>build.modulePreload: true</code> 自动预加载 chunk</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- 渲染性能 -->
    <div class="doc-section">
      <h2 class="doc-section-title">🎨 渲染性能优化</h2>

      <div class="doc-card">
        <h3 class="doc-card-title">5. 减少重排与重绘</h3>
        <div class="problem-box">
          <strong>❌ 问题：</strong>频繁操作 DOM 样式触发重排（Reflow），页面卡顿掉帧
        </div>
        <div class="solution-box">
          <strong>✅ 优化方案：</strong>
          <ul>
            <li><strong>批量修改样式：</strong>使用 <code>cssText</code> 或 <code>className</code> 一次性修改，避免逐条设置</li>
            <li><strong>离线操作 DOM：</strong>使用 <code>DocumentFragment</code> 或 <code>cloneNode</code> 在内存中操作后再插入</li>
            <li><strong>避免强制同步布局：</strong>不要交替读写 <code>offsetHeight/scrollTop</code> 等属性</li>
            <li><strong>使用 transform/opacity：</strong>这两个属性不触发重排，由 GPU 直接合成</li>
            <li><strong>will-change 提示：</strong>对即将动画的元素提前声明 <code>will-change: transform</code></li>
          </ul>
        </div>
      </div>

      <div class="doc-card">
        <h3 class="doc-card-title">6. 虚拟滚动</h3>
        <div class="problem-box">
          <strong>❌ 问题：</strong>长列表（表格/聊天记录）渲染 thousands 个 DOM 节点，页面极度卡顿
        </div>
        <div class="solution-box">
          <strong>✅ 优化方案：</strong>
          <ul>
            <li><strong>只渲染可视区：</strong>使用 vue-virtual-scroller / react-window 只渲染视口内元素</li>
            <li><strong>回收 DOM 节点：</strong>滚动时复用离开视口的节点，渲染新进入的数据</li>
            <li><strong>固定高度估算：</strong>提前知道每项高度，精确计算滚动位置和缓冲区</li>
            <li><strong>分页加载：</strong>配合无限滚动，按需请求数据，避免一次性加载全部</li>
          </ul>
        </div>
      </div>

      <div class="doc-card">
        <h3 class="doc-card-title">7. CSS 优化</h3>
        <div class="problem-box">
          <strong>❌ 问题：</strong>CSS 选择器复杂、样式冗余、动画性能差
        </div>
        <div class="solution-box">
          <strong>✅ 优化方案：</strong>
          <ul>
            <li><strong>避免深层嵌套：</strong>选择器层级不超过 3 层，减少匹配计算</li>
            <li><strong>提取关键 CSS：</strong>内联首屏必需样式，异步加载剩余 CSS</li>
            <li><strong>CSS 变量复用：</strong>使用 CSS Custom Properties 统一管理颜色和尺寸</li>
            <li><strong>硬件加速动画：</strong>优先使用 <code>transform</code> 和 <code>opacity</code>，避免 <code>width/height/top/left</code></li>
            <li><strong>减少复杂滤镜：</strong><code>backdrop-filter</code>、<code>blur</code> 消耗 GPU，谨慎使用</li>
            <li><strong>contain 属性：</strong><code>contain: layout paint</code> 隔离渲染区域，减少影响范围</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- JavaScript 性能 -->
    <div class="doc-section">
      <h2 class="doc-section-title">⚙️ JavaScript 性能优化</h2>

      <div class="doc-card">
        <h3 class="doc-card-title">8. 防抖与节流</h3>
        <div class="problem-box">
          <strong>❌ 问题：</strong>高频事件（滚动、输入、resize）触发大量计算，阻塞主线程
        </div>
        <div class="solution-box">
          <strong>✅ 优化方案：</strong>
          <ul>
            <li><strong>防抖（Debounce）：</strong>输入框搜索延迟 300ms 执行，减少请求次数</li>
            <li><strong>节流（Throttle）：</strong>滚动事件每 16ms（60fps）最多执行一次</li>
            <li><strong>requestAnimationFrame：</strong>动画和滚动回调使用 RAF 对齐刷新率</li>
            <li><strong>Intersection Observer：</strong>替代 scroll 监听，原生优化性能</li>
          </ul>
        </div>
      </div>

      <div class="doc-card">
        <h3 class="doc-card-title">9. Web Worker  offload</h3>
        <div class="problem-box">
          <strong>❌ 问题：</strong>复杂计算（大数据排序、图像处理）阻塞主线程，页面无响应
        </div>
        <div class="solution-box">
          <strong>✅ 优化方案：</strong>
          <ul>
            <li><strong>Web Worker：</strong>将计算密集型任务移到后台线程，主线程保持响应</li>
            <li><strong>Comlink 库：</strong>简化 Worker 通信，像调用普通函数一样使用</li>
            <li><strong>WebAssembly：</strong>图像处理、视频编解码等用 WASM 加速</li>
            <li><strong>任务分片：</strong>长任务拆分为小片段，每帧执行一部分，避免阻塞</li>
          </ul>
        </div>
      </div>

      <div class="doc-card">
        <h3 class="doc-card-title">10. 内存管理</h3>
        <div class="problem-box">
          <strong>❌ 问题：</strong>内存泄漏导致页面越用越卡，最终崩溃刷新
        </div>
        <div class="solution-box">
          <strong>✅ 优化方案：</strong>
          <ul>
            <li><strong>清理事件监听：</strong>组件卸载时移除 <code>addEventListener</code>、定时器、WebSocket</li>
            <li><strong>断开引用：</strong>大数据对象使用后置为 <code>null</code>，帮助垃圾回收</li>
            <li><strong>避免闭包陷阱：</strong>循环引用导致对象无法被回收</li>
            <li><strong>使用 WeakMap/WeakSet：</strong>键对象可被垃圾回收，不阻止释放</li>
            <li><strong>图片释放：</strong>长列表图片离开视口后撤销 <code>src</code>，释放内存</li>
            <li><strong>监控内存：</strong>Chrome DevTools Memory 面板定期排查泄漏</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- 网络性能 -->
    <div class="doc-section">
      <h2 class="doc-section-title">🌐 网络性能优化</h2>

      <div class="doc-card">
        <h3 class="doc-card-title">11. HTTP/2 与 HTTP/3</h3>
        <div class="problem-box">
          <strong>❌ 问题：</strong>HTTP/1.1 队头阻塞、连接数限制，资源加载慢
        </div>
        <div class="solution-box">
          <strong>✅ 优化方案：</strong>
          <ul>
            <li><strong>HTTP/2 多路复用：</strong>单一连接并行传输多个请求，无队头阻塞</li>
            <li><strong>服务器推送：</strong>主动推送关键资源，减少往返延迟</li>
            <li><strong>HTTP/3 QUIC：</strong>基于 UDP，连接迁移更快，弱网环境更稳定</li>
            <li><strong>TLS 1.3：</strong>减少握手往返，0-RTT 恢复会话</li>
          </ul>
        </div>
      </div>

      <div class="doc-card">
        <h3 class="doc-card-title">12. 接口优化</h3>
        <div class="problem-box">
          <strong>❌ 问题：</strong>接口响应慢、数据冗余、请求过多
        </div>
        <div class="solution-box">
          <strong>✅ 优化方案：</strong>
          <ul>
            <li><strong>接口聚合：</strong>BFF 层合并多个接口，减少前端请求次数</li>
            <li><strong>GraphQL：</strong>按需获取字段，避免 Over-fetching 和 Under-fetching</li>
            <li><strong>数据压缩：</strong>启用 gzip/brotli，大数据使用 Protocol Buffers</li>
            <li><strong>分页与游标：</strong>大数据列表分页加载，使用游标避免深分页性能问题</li>
            <li><strong>请求去重：</strong>相同并发请求合并为一次，使用 axios-cancel 或 SWR</li>
            <li><strong>Stale-While-Revalidate：</strong>SWR 策略，先读缓存再后台更新</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- 框架专项优化 -->
    <div class="doc-section">
      <h2 class="doc-section-title">🔧 Vue/React 专项优化</h2>

      <div class="doc-card">
        <h3 class="doc-card-title">13. Vue 性能优化</h3>
        <div class="problem-box">
          <strong>❌ 问题：</strong>组件过度渲染、响应式数据滥用、大型应用卡顿
        </div>
        <div class="solution-box">
          <strong>✅ 优化方案：</strong>
          <ul>
            <li><strong>v-once / v-memo：</strong>静态内容只渲染一次，跳过后续更新</li>
            <li><strong>shallowRef / shallowReactive：</strong>深层对象不做响应式，减少追踪开销</li>
            <li><strong>computed 缓存：</strong>复杂计算用 computed，避免每次渲染重新计算</li>
            <li><strong>组件懒加载：</strong><code>defineAsyncComponent</code> 按需加载非首屏组件</li>
            <li><strong>KeepAlive 缓存：</strong>切换标签页时保留组件状态，避免重复创建</li>
            <li><strong>优化 v-for：</strong>必加 <code>:key</code>，避免使用 <code>v-if</code> 和 <code>v-for</code> 同层</li>
            <li><strong>拆分为小组件：</strong>细粒度组件减少不必要的重渲染范围</li>
          </ul>
        </div>
      </div>

      <div class="doc-card">
        <h3 class="doc-card-title">14. React 性能优化</h3>
        <div class="problem-box">
          <strong>❌ 问题：</strong>不必要的重渲染、Context 滥用、大型列表卡顿
        </div>
        <div class="solution-box">
          <strong>✅ 优化方案：</strong>
          <ul>
            <li><strong>React.memo：</strong>包裹纯展示组件，props 不变跳过渲染</li>
            <li><strong>useMemo / useCallback：</strong>缓存计算结果和函数引用</li>
            <li><strong>虚拟列表：</strong>react-window / react-virtualized 处理长列表</li>
            <li><strong>代码分割：</strong>React.lazy + Suspense 按需加载路由组件</li>
            <li><strong>状态拆分：</strong>避免单一 Context 存储全部状态，使用 Zustand/Jotai</li>
            <li><strong>useTransition：</strong>非紧急更新标记为 transition，不阻塞交互</li>
            <li><strong>Server Components：</strong>Next.js RSC 减少客户端 JS 体积</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- 监控与工具 -->
    <div class="doc-section">
      <h2 class="doc-section-title">📈 性能监控与工具</h2>

      <div class="doc-card">
        <h3 class="doc-card-title">15. 性能分析工具</h3>
        <div class="tools-grid">
          <div class="tool-item">
            <div class="tool-name">🔍 Lighthouse</div>
            <div class="tool-desc">Chrome 内置，全面评分 + 优化建议</div>
          </div>
          <div class="tool-item">
            <div class="tool-name">🔍 WebPageTest</div>
            <div class="tool-desc">多地点、多设备真实网络测试</div>
          </div>
          <div class="tool-item">
            <div class="tool-name">🔍 Chrome DevTools</div>
            <div class="tool-desc">Performance / Memory / Network 面板深度分析</div>
          </div>
          <div class="tool-item">
            <div class="tool-name">🔍 Bundle Analyzer</div>
            <div class="tool-desc">可视化分析打包体积，找出大依赖</div>
          </div>
          <div class="tool-item">
            <div class="tool-name">🔍 Sentry / Datadog</div>
            <div class="tool-desc">生产环境真实用户性能监控（RUM）</div>
          </div>
          <div class="tool-item">
            <div class="tool-name">🔍 Performance API</div>
            <div class="tool-desc">代码中手动埋点，精确测量关键流程耗时</div>
          </div>
        </div>
      </div>

      <div class="doc-card">
        <h3 class="doc-card-title">16. 性能预算</h3>
        <div class="problem-box">
          <strong>❌ 问题：</strong>性能随版本迭代逐渐劣化，没有量化约束
        </div>
        <div class="solution-box">
          <strong>✅ 优化方案：</strong>
          <ul>
            <li><strong>设定预算：</strong>JS < 200KB（gzip）、CSS < 50KB、图片 < 500KB/页</li>
            <li><strong>CI 拦截：</strong>构建时检查体积，超限自动阻断合并</li>
            <li><strong>定期审计：</strong>每月 Lighthouse 评分检查，低于 90 分必须优化</li>
            <li><strong>真实用户监控：</strong>收集 75 分位数的 LCP/FID/CLS，持续追踪趋势</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- 检查清单 -->
    <div class="doc-section">
      <h2 class="doc-section-title">✅ 性能优化检查清单</h2>
      <div class="checklist">
        <label class="check-item"><input type="checkbox"> 启用 Gzip/Brotli 压缩</label>
        <label class="check-item"><input type="checkbox"> 静态资源添加长期缓存头</label>
        <label class="check-item"><input type="checkbox"> 图片使用 WebP/AVIF 格式</label>
        <label class="check-item"><input type="checkbox"> 实现路由懒加载</label>
        <label class="check-item"><input type="checkbox"> 关键 CSS 内联，异步加载其余</label>
        <label class="check-item"><input type="checkbox"> 使用 CDN 分发静态资源</label>
        <label class="check-item"><input type="checkbox"> 长列表使用虚拟滚动</label>
        <label class="check-item"><input type="checkbox"> 高频事件已防抖/节流</label>
        <label class="check-item"><input type="checkbox"> 生产环境移除 console/debugger</label>
        <label class="check-item"><input type="checkbox"> 组件卸载时清理事件监听和定时器</label>
        <label class="check-item"><input type="checkbox"> Lighthouse 评分 >= 90</label>
        <label class="check-item"><input type="checkbox"> Core Web Vitals 全部达标</label>
      </div>
    </div>
  </div>
</template>

<style scoped>
.metrics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 16px;
  margin-top: 16px;
}

.metric-card {
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 10px;
  padding: 16px;
  text-align: center;
}

.metric-name {
  font-size: 1.5rem;
  font-weight: 700;
  color: #58a6ff;
}

.metric-desc {
  font-size: 0.8rem;
  color: #8b949e;
  margin: 4px 0;
}

.metric-target {
  font-size: 0.75rem;
  color: #3fb950;
  font-weight: 500;
}

.problem-box {
  background: rgba(255, 99, 71, 0.08);
  border-left: 3px solid #ff6347;
  padding: 12px 16px;
  margin-bottom: 12px;
  border-radius: 0 8px 8px 0;
  color: #c9d1d9;
}

.solution-box {
  background: rgba(63, 185, 80, 0.05);
  border-left: 3px solid #3fb950;
  padding: 12px 16px;
  border-radius: 0 8px 8px 0;
  color: #c9d1d9;
}

.solution-box ul {
  margin: 8px 0 0 0;
  padding-left: 18px;
}

.solution-box li {
  margin-bottom: 8px;
  line-height: 1.6;
}

.solution-box li strong {
  color: #7ee787;
}

.tools-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 12px;
  margin-top: 12px;
}

.tool-item {
  background: #0d1117;
  border: 1px solid #30363d;
  border-radius: 8px;
  padding: 14px;
}

.tool-name {
  font-weight: 600;
  color: #f0f6fc;
  margin-bottom: 4px;
}

.tool-desc {
  font-size: 0.85rem;
  color: #8b949e;
}

.checklist {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 10px;
  margin-top: 16px;
}

.check-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 8px;
  color: #c9d1d9;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.15s;
}

.check-item:hover {
  border-color: #58a6ff;
  background: rgba(88, 166, 255, 0.05);
}

.check-item input[type="checkbox"] {
  width: 18px;
  height: 18px;
  accent-color: #58a6ff;
  cursor: pointer;
}
</style>
