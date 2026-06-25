<template>
  <div class="slide" :class="{ 'slide--active': active }">
    <div class="slide__content" v-html="html"></div>
  </div>
</template>

<script setup>
defineProps({
  html: {
    type: String,
    default: ''
  },
  active: {
    type: Boolean,
    default: false
  }
});
</script>

<style scoped>
.slide {
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #fff;
  border-radius: 6px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  position: relative;
}

.slide__content {
  width: 100%;
  height: 100%;
  padding: 5% 7%;
  overflow: auto;
  box-sizing: border-box;
  font-size: 22px;
  line-height: 1.6;
  color: #2c3e50;
}

/* 深度样式：作用于 v-html 内容 */
.slide__content :deep(h1) {
  font-size: 2.4em;
  margin: 0.3em 0 0.5em;
  color: #1a1a2e;
  border-bottom: 3px solid #4a90d9;
  padding-bottom: 0.2em;
}

.slide__content :deep(h2) {
  font-size: 1.8em;
  margin: 0.4em 0 0.4em;
  color: #16213e;
}

.slide__content :deep(h3) {
  font-size: 1.4em;
  margin: 0.4em 0 0.3em;
  color: #0f3460;
}

.slide__content :deep(ul),
.slide__content :deep(ol) {
  margin: 0.4em 0;
  padding-left: 1.5em;
}

.slide__content :deep(li) {
  margin: 0.25em 0;
}

.slide__content :deep(code) {
  background: #f0f4f8;
  padding: 0.1em 0.4em;
  border-radius: 3px;
  font-family: 'SF Mono', 'Monaco', monospace;
  font-size: 0.85em;
  color: #d63384;
}

.slide__content :deep(pre.hljs) {
  background: #f6f8fa;
  padding: 16px 20px;
  border-radius: 6px;
  overflow-x: auto;
  font-size: 0.7em;
  line-height: 1.5;
  margin: 0.5em 0;
}

.slide__content :deep(pre.hljs code) {
  background: none;
  color: inherit;
  padding: 0;
}

.slide__content :deep(blockquote) {
  border-left: 4px solid #4a90d9;
  padding-left: 1em;
  margin: 0.5em 0;
  color: #555;
  background: #f7fbff;
  padding: 0.5em 1em;
  border-radius: 0 4px 4px 0;
}

.slide__content :deep(.math-inline) {
  display: inline;
}

.slide__content :deep(.math-block) {
  display: flex;
  justify-content: center;
  margin: 0.6em 0;
  overflow-x: auto;
}

.slide__content :deep(.math-block .katex-display) {
  margin: 0;
}

.slide__content :deep(.empty-slide) {
  color: #bbb;
  text-align: center;
  margin-top: 40%;
}

.slide__content :deep(.math-error) {
  color: #d32f2f;
  background: #ffebee;
  padding: 2px 6px;
  border-radius: 3px;
}

.slide__content :deep(a) {
  color: #4a90d9;
  text-decoration: none;
}

.slide__content :deep(a:hover) {
  text-decoration: underline;
}

.slide__content :deep(table) {
  border-collapse: collapse;
  margin: 0.5em 0;
  width: 100%;
}

.slide__content :deep(th),
.slide__content :deep(td) {
  border: 1px solid #ddd;
  padding: 0.4em 0.8em;
  text-align: left;
}

.slide__content :deep(th) {
  background: #f0f4f8;
  font-weight: 600;
}
</style>
