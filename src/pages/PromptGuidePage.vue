<template>
  <div>
    <h1 class="doc-title">📝 组件封装提示词指南</h1>
    <p class="doc-subtitle">参考 PingCode 组件库封装方法论，让 AI 产出更接近可落地的组件库代码</p>

    <div class="doc-section">
      <h2 class="doc-section-title">为什么提示词不能只写「帮我封装一个组件」</h2>
      <div class="doc-card">
        <p>很多人写组件库封装提示词时，习惯把任务描述得很短。这种写法的问题是，模型会自己补全很多默认假设，而这些假设未必符合你的项目。</p>
        <br />
        <table>
          <thead>
            <tr>
              <th>维度</th>
              <th>需要写清什么</th>
              <th>不写会怎样</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>场景</td>
              <td>基础 UI、业务组件还是复合组件</td>
              <td>模型容易过度设计或过度简化</td>
            </tr>
            <tr>
              <td>输入输出</td>
              <td>props、事件、插槽、默认值、受控/非受控</td>
              <td>API 设计会混乱</td>
            </tr>
            <tr>
              <td>约束</td>
              <td>框架版本、样式方案、可访问性、命名规则</td>
              <td>产物难以接入现有项目</td>
            </tr>
            <tr>
              <td>交付物</td>
              <td>只要代码，还是要类型、文档、测试</td>
              <td>结果不完整</td>
            </tr>
            <tr>
              <td>质量标准</td>
              <td>边界处理、异常状态、空态、禁用态</td>
              <td>容易漏掉关键细节</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">提示词六要素模板</h2>
      <div class="doc-card">
        <div class="prompt-guide-item">
          <h4>📌 一、组件定位与目标</h4>
          <p>明确组件解决什么问题、面向什么场景。例如：「封装一个 Glassmorphism 风格的通用卡片组件，适用于仪表盘、设置面板等场景。」</p>
        </div>
        <div class="prompt-guide-item">
          <h4>🎯 二、核心职责与边界</h4>
          <p>明确组件该做什么、不该做什么。例如：「提供半透明毛玻璃视觉效果，不处理业务逻辑，仅负责视觉呈现。」</p>
        </div>
        <div class="prompt-guide-item">
          <h4>⚙️ 三、Props / 输入设计</h4>
          <p>列出所有属性名、类型、默认值和说明。例如：blur（number, 20, '背景模糊半径'）、opacity（number, 0.25, '背景透明度'）。</p>
        </div>
        <div class="prompt-guide-item">
          <h4>🎨 四、视觉与交互规范</h4>
          <p>说明主题色、间距、边框、字号、状态样式、响应式表现，以及点击、悬停、禁用、加载等交互逻辑。</p>
        </div>
        <div class="prompt-guide-item">
          <h4>📤 五、交付标准</h4>
          <p>明确输出格式：Vue3 单文件组件、TypeScript Props 类型定义、使用示例、CSS 变量说明等。</p>
        </div>
        <div class="prompt-guide-item">
          <h4>⚠️ 六、边界与异常处理</h4>
          <p>说明性能注意事项、浏览器兼容性、可访问性问题、使用限制等。</p>
        </div>
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">6 个案例速查</h2>
      <div class="doc-card">
        <table>
          <thead>
            <tr>
              <th>组件类型</th>
              <th>核心关注点</th>
              <th>常见坑</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>基础按钮</td>
              <td>类型/尺寸/状态/图标/加载态</td>
              <td>把图标按钮/文字按钮/链接按钮混成一个</td>
            </tr>
            <tr>
              <td>表单输入</td>
              <td>受控与非受控/校验状态/前缀后缀</td>
              <td>值同步逻辑出错</td>
            </tr>
            <tr>
              <td>弹窗组件</td>
              <td>遮罩/滚动锁定/键盘交互/点击外部关闭</td>
              <td>关闭时残留滚动锁定问题</td>
            </tr>
            <tr>
              <td>下拉选择</td>
              <td>单选/多选/搜索/异步加载/空状态</td>
              <td>搜索状态和选中状态互相干扰</td>
            </tr>
            <tr>
              <td>表格组件</td>
              <td>列配置/分页/排序/固定列/行选择</td>
              <td>把接口调用写死在组件内部</td>
            </tr>
            <tr>
              <td>业务复合组件</td>
              <td>交互组合/基础展示/不耦合请求</td>
              <td>写成页面片段而不是可复用组件</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="doc-section">
      <h2 class="doc-section-title">最容易踩的坑</h2>
      <div class="doc-card">
        <ul>
          <li><strong>把业务逻辑塞进通用组件</strong> — 比如按钮里写提交接口，输入框里写校验规则</li>
          <li><strong>只描述外观，不描述状态</strong> — 不写关闭方式、滚动处理、快捷键、空态和异常态</li>
          <li><strong>没有写输出标准</strong> — 不要求类型定义、使用示例、边界说明</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.prompt-guide-item {
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #30363d;
}
.prompt-guide-item:last-child {
  margin-bottom: 0;
  padding-bottom: 0;
  border-bottom: none;
}
.prompt-guide-item h4 {
  color: #58a6ff;
  margin-bottom: 8px;
}
.prompt-guide-item p {
  color: #c9d1d9;
  line-height: 1.7;
}
</style>
