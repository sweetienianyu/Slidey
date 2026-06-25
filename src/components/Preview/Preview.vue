<template>
  <div class="preview">
    <div v-if="!presentMode" class="preview__header">
      <span class="preview__title">预览</span>
      <span class="preview__counter">{{ current + 1 }} / {{ total }}</span>
    </div>

    <div class="preview__main">
      <!-- 演示模式：仅显示当前页 -->
      <div v-if="presentMode" class="preview__present">
        <Slide :html="slidesHtml[current] || ''" :active="true" />
      </div>

      <!-- 普通模式：当前页大图 -->
      <div v-else class="preview__current">
        <Slide :html="slidesHtml[current] || ''" :active="true" />
      </div>

      <!-- 普通模式：缩略图列表 -->
      <div v-if="!presentMode" class="preview__thumbs">
        <div
          v-for="(html, idx) in slidesHtml"
          :key="idx"
          class="thumb"
          :class="{ 'thumb--active': idx === current }"
          @click="$emit('select', idx)"
        >
          <div class="thumb__index">{{ idx + 1 }}</div>
          <div class="thumb__content">
            <Slide :html="html" :active="false" />
          </div>
        </div>
      </div>
    </div>

    <!-- 导航控制 -->
    <div class="preview__nav">
      <button
        class="nav-btn"
        :disabled="current <= 0"
        @click="$emit('navigate', current - 1)"
      >‹ 上一页</button>
      <span class="nav-hint">← / → 键切换 · F 全屏</span>
      <button
        class="nav-btn"
        :disabled="current >= total - 1"
        @click="$emit('navigate', current + 1)"
      >下一页 ›</button>
    </div>
  </div>
</template>

<script setup>
import Slide from './Slide.vue';

defineProps({
  slidesHtml: {
    type: Array,
    default: () => []
  },
  current: {
    type: Number,
    default: 0
  },
  total: {
    type: Number,
    default: 0
  },
  presentMode: {
    type: Boolean,
    default: false
  }
});

defineEmits(['navigate', 'select']);
</script>

<style scoped>
.preview {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #eef1f5;
}

.preview__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 16px;
  background: #f0f0f0;
  border-bottom: 1px solid #e0e0e0;
  font-size: 13px;
  color: #666;
}

.preview__title {
  font-weight: 600;
}

.preview__counter {
  font-family: 'SF Mono', monospace;
  color: #4a90d9;
  font-weight: 600;
}

.preview__main {
  flex: 1;
  display: flex;
  gap: 16px;
  padding: 20px;
  overflow: hidden;
}

.preview__present {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
}

.preview__present :deep(.slide) {
  width: min(100%, calc((100vh - 200px) * 16 / 9));
  max-height: 100%;
}

/* 演示模式：幻灯片占满整个视口（保持 16:9） */
.preview__present:fullscreen :deep(.slide),
.preview__present:-webkit-full-screen :deep(.slide) {
  width: min(100vw, calc(100vh * 16 / 9));
  height: min(100vh, calc(100vw * 9 / 16));
  max-width: 100%;
  max-height: 100%;
  box-shadow: none;
  border-radius: 0;
}

/* 父级全屏时（app--present）幻灯片占满 */
:global(.app--present .preview__present .slide) {
  width: min(100vw, calc(100vh * 16 / 9));
  height: min(100vh, calc(100vw * 9 / 16));
  max-width: 100%;
  max-height: 100%;
  box-shadow: none;
  border-radius: 0;
}

.preview__current {
  flex: 1.4;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: auto;
}

.preview__current :deep(.slide) {
  max-width: 100%;
}

.preview__thumbs {
  flex: 0.6;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-right: 4px;
}

.thumb {
  display: flex;
  gap: 8px;
  padding: 6px;
  border-radius: 6px;
  cursor: pointer;
  border: 2px solid transparent;
  transition: all 0.15s;
}

.thumb:hover {
  background: rgba(74, 144, 217, 0.08);
}

.thumb--active {
  border-color: #4a90d9;
  background: rgba(74, 144, 217, 0.1);
}

.thumb__index {
  font-size: 12px;
  color: #999;
  min-width: 18px;
  padding-top: 2px;
  font-weight: 600;
}

.thumb__content {
  flex: 1;
  /* 缩小缩略图 */
  transform: scale(1);
  transform-origin: top left;
}

.thumb__content :deep(.slide__content) {
  font-size: 10px;
  padding: 8px 10px;
}

.preview__nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 16px;
  background: #f0f0f0;
  border-top: 1px solid #e0e0e0;
}

.nav-btn {
  padding: 6px 14px;
  border: 1px solid #ccc;
  background: #fff;
  border-radius: 4px;
  cursor: pointer;
  font-size: 13px;
  transition: all 0.15s;
}

.nav-btn:hover:not(:disabled) {
  background: #4a90d9;
  color: #fff;
  border-color: #4a90d9;
}

.nav-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.nav-hint {
  font-size: 12px;
  color: #999;
}
</style>
