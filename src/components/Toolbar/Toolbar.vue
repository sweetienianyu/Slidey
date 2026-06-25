<template>
  <div class="toolbar">
    <div class="toolbar__brand">
      <span class="brand-icon">▦</span>
      <span class="brand-text">Slidey</span>
    </div>

    <div class="toolbar__actions">
      <button class="tool-btn" :class="{ 'tool-btn--active': presentMode }" @click="$emit('toggle-present')">
        {{ presentMode ? '退出演示' : '演示模式' }}
      </button>
      <button class="tool-btn" @click="$emit('load-sample')">载入示例</button>
      <button class="tool-btn" @click="$emit('clear')">清空</button>
      <button class="tool-btn" @click="$emit('export')">导出 HTML</button>
    </div>

    <div class="toolbar__info">
      共 {{ slideCount }} 页
    </div>
  </div>
</template>

<script setup>
defineProps({
  presentMode: {
    type: Boolean,
    default: false
  },
  slideCount: {
    type: Number,
    default: 0
  }
});

defineEmits(['toggle-present', 'load-sample', 'clear', 'export']);
</script>

<style scoped>
.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  height: 48px;
  background: #1a1a2e;
  color: #fff;
  flex-shrink: 0;
}

.toolbar__brand {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  font-size: 16px;
}

.brand-icon {
  color: #4a90d9;
  font-size: 20px;
}

.toolbar__actions {
  display: flex;
  gap: 8px;
}

.tool-btn {
  padding: 6px 14px;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #fff;
  border-radius: 4px;
  cursor: pointer;
  font-size: 13px;
  transition: all 0.15s;
}

.tool-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.4);
}

.tool-btn--active {
  background: #4a90d9;
  border-color: #4a90d9;
}

.toolbar__info {
  font-size: 13px;
  color: #aaa;
}
</style>
