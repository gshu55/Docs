<template>
  <div class="code-wrapper">
    <button class="copy-btn" @click="copyCode">{{ copied ? '已复制' : '复制' }}</button>
    <pre><code ref="codeEl">{{ code }}</code></pre>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  code: string
}>()

const copied = ref(false)

function copyCode() {
  navigator.clipboard.writeText(props.code).then(() => {
    copied.value = true
    setTimeout(() => copied.value = false, 2000)
  })
}
</script>

<style scoped>
.code-wrapper {
  position: relative;
}

pre {
  background: #0d1117;
  border: 1px solid #30363d;
  border-radius: 8px;
  padding: 16px;
  overflow-x: auto;
  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace;
  font-size: 0.82rem;
  line-height: 1.6;
  color: #c9d1d9;
}

.copy-btn {
  position: absolute;
  top: 8px;
  right: 8px;
  background: #21262d;
  border: 1px solid #30363d;
  color: #8b949e;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.75rem;
  cursor: pointer;
  transition: all 0.2s;
  z-index: 2;
}

.copy-btn:hover {
  background: #30363d;
  color: #f0f6fc;
}
</style>
