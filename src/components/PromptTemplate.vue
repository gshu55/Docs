<template>
  <div class="prompt-template">
    <div class="prompt-header">
      <span class="prompt-badge">📝 组件封装提示词模板</span>
      <span class="prompt-ref">参考 PingCode 组件库封装方法论</span>
    </div>

    <div class="prompt-section">
      <h4>📌 一、组件定位与目标</h4>
      <p>{{ prompt.goal }}</p>
    </div>

    <div class="prompt-section">
      <h4>🎯 二、核心职责与边界</h4>
      <ul>
        <li v-for="(item, i) in prompt.responsibilities" :key="i">{{ item }}</li>
      </ul>
    </div>

    <div class="prompt-section">
      <h4>⚙️ 三、Props / 输入设计</h4>
      <table>
        <thead>
          <tr>
            <th>属性名</th>
            <th>类型</th>
            <th>默认值</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(prop, i) in prompt.props" :key="i">
            <td><code>{{ prop.name }}</code></td>
            <td>{{ prop.type }}</td>
            <td>{{ prop.default }}</td>
            <td>{{ prop.desc }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="prompt-section">
      <h4>🎨 四、视觉与交互规范</h4>
      <ul>
        <li v-for="(item, i) in prompt.styles" :key="i">{{ item }}</li>
      </ul>
    </div>

    <div class="prompt-section">
      <h4>📤 五、交付标准</h4>
      <ul>
        <li v-for="(item, i) in prompt.deliverables" :key="i">{{ item }}</li>
      </ul>
    </div>

    <div class="prompt-section">
      <h4>⚠️ 六、边界与异常处理</h4>
      <ul>
        <li v-for="(item, i) in prompt.boundaries" :key="i">{{ item }}</li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
interface PropDef {
  name: string
  type: string
  default: string
  desc: string
}

interface PromptData {
  goal: string
  responsibilities: string[]
  props: PropDef[]
  styles: string[]
  deliverables: string[]
  boundaries: string[]
}

defineProps<{
  prompt: PromptData
}>()
</script>

<style scoped>
.prompt-template {
  background: linear-gradient(135deg, rgba(88, 166, 255, 0.05), rgba(139, 92, 246, 0.05));
  border: 1px solid rgba(88, 166, 255, 0.2);
  border-radius: 12px;
  padding: 24px;
  margin: 20px 0;
}

.prompt-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  flex-wrap: wrap;
  gap: 8px;
}

.prompt-badge {
  background: rgba(88, 166, 255, 0.15);
  color: #58a6ff;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
}

.prompt-ref {
  color: #8b949e;
  font-size: 0.8rem;
}

.prompt-section {
  margin-bottom: 20px;
}

.prompt-section:last-child {
  margin-bottom: 0;
}

.prompt-section h4 {
  color: #f0f6fc;
  font-size: 0.95rem;
  margin-bottom: 10px;
}

.prompt-section p {
  color: #c9d1d9;
  line-height: 1.7;
}

.prompt-section ul {
  padding-left: 20px;
}

.prompt-section li {
  color: #c9d1d9;
  margin-bottom: 6px;
  line-height: 1.6;
}

.prompt-section table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 8px;
}

.prompt-section th,
.prompt-section td {
  padding: 8px 12px;
  text-align: left;
  border: 1px solid #30363d;
  font-size: 0.85rem;
}

.prompt-section th {
  background: #21262d;
  font-weight: 600;
  color: #f0f6fc;
}
</style>
