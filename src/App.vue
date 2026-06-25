<template>
  <div class="app" :class="{ 'app--present': presentMode }" ref="appRef">
    <Toolbar
      v-show="!presentMode"
      :present-mode="presentMode"
      :slide-count="slidesHtml.length"
      @toggle-present="togglePresent"
      @load-sample="loadSample"
      @clear="clearContent"
      @export="exportHtml"
    />

    <div class="app__body" :class="{ 'app__body--present': presentMode }">
      <Editor
        v-show="!presentMode"
        v-model="content"
      />
      <Preview
        :slides-html="slidesHtml"
        :current="currentIndex"
        :total="slidesHtml.length"
        :present-mode="presentMode"
        @navigate="navigate"
        @select="currentIndex = $event"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue';
import Toolbar from './components/Toolbar/Toolbar.vue';
import Editor from './components/Editor/Editor.vue';
import Preview from './components/Preview/Preview.vue';
import { splitSlides } from './utils/slideSplitter.js';
import { renderAllSlides } from './utils/markdownParser.js';
import { SAMPLE_CONTENT } from './utils/sampleContent.js';

const content = ref(SAMPLE_CONTENT);
const currentIndex = ref(0);
const presentMode = ref(false);
const appRef = ref(null);

// 计算：分割 + 渲染
const slidesHtml = computed(() => {
  const slides = splitSlides(content.value);
  return renderAllSlides(slides);
});

// 监听内容变化，保证索引不越界
watch(slidesHtml, (val) => {
  if (currentIndex.value >= val.length) {
    currentIndex.value = Math.max(0, val.length - 1);
  }
});

const navigate = (idx) => {
  if (idx >= 0 && idx < slidesHtml.value.length) {
    currentIndex.value = idx;
  }
};

// 演示模式：进入时请求浏览器全屏，退出时退出全屏
const togglePresent = async () => {
  if (!presentMode.value) {
    presentMode.value = true;
    // 请求浏览器全屏
    try {
      if (appRef.value && appRef.value.requestFullscreen) {
        await appRef.value.requestFullscreen();
      } else if (appRef.value && appRef.value.webkitRequestFullscreen) {
        appRef.value.webkitRequestFullscreen();
      }
    } catch (e) {
      // 全屏请求失败时仍以 CSS 全屏模式展示
    }
  } else {
    presentMode.value = false;
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      try {
        if (document.exitFullscreen) await document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      } catch (e) {
        // 忽略退出全屏错误
      }
    }
  }
};

const loadSample = () => {
  if (confirm('载入示例将覆盖当前内容，是否继续？')) {
    content.value = SAMPLE_CONTENT;
    currentIndex.value = 0;
  }
};

const clearContent = () => {
  if (confirm('确定清空所有内容？')) {
    content.value = '';
    currentIndex.value = 0;
  }
};

// 键盘导航
const handleKeyDown = (e) => {
  // 编辑器中不拦截（除非演示模式）
  const inEditor = e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT';
  if (inEditor && !presentMode.value) return;

  if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
    e.preventDefault();
    navigate(currentIndex.value + 1);
  } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
    e.preventDefault();
    navigate(currentIndex.value - 1);
  } else if (e.key === 'f' || e.key === 'F') {
    togglePresent();
  } else if (e.key === 'Escape' && presentMode.value) {
    // 浏览器全屏下 Esc 会自动退出全屏，这里同步状态
    presentMode.value = false;
  }
};

// 监听浏览器全屏状态变化（用户 Esc 退出全屏时同步 presentMode）
const handleFullscreenChange = () => {
  const isFullscreen = !!(document.fullscreenElement || document.webkitFullscreenElement);
  if (!isFullscreen && presentMode.value) {
    presentMode.value = false;
  }
};

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown);
  document.addEventListener('fullscreenchange', handleFullscreenChange);
  document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown);
  document.removeEventListener('fullscreenchange', handleFullscreenChange);
  document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
});

// 导出 HTML
const exportHtml = () => {
  const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<title>导出的幻灯片</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/highlight.js@11.9.0/styles/github.min.css">
<style>
body { margin: 0; font-family: -apple-system, sans-serif; background: #1a1a2e; }
.slide { width: 80vw; max-width: 1280px; aspect-ratio: 16/9; margin: 40px auto; background: #fff; border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.3); padding: 5% 7%; box-sizing: border-box; font-size: 22px; line-height: 1.6; overflow: auto; }
h1 { font-size: 2.4em; border-bottom: 3px solid #4a90d9; padding-bottom: 0.2em; }
h2 { font-size: 1.8em; }
pre.hljs { background: #f6f8fa; padding: 16px; border-radius: 6px; font-size: 0.8em; }
code { background: #f0f4f8; padding: 0.1em 0.4em; border-radius: 3px; }
.math-block { display: flex; justify-content: center; margin: 0.6em 0; }
blockquote { border-left: 4px solid #4a90d9; padding: 0.5em 1em; background: #f7fbff; margin: 0.5em 0; }
table { border-collapse: collapse; width: 100%; }
th, td { border: 1px solid #ddd; padding: 0.4em 0.8em; }
th { background: #f0f4f8; }
</style>
</head>
<body>
${slidesHtml.value.map(h => `<div class="slide">${h}</div>`).join('\n')}
</body>
</html>`;
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'slides.html';
  a.click();
  URL.revokeObjectURL(url);
};
</script>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
  background: #fff;
}

/* 演示模式：全屏黑底，预览占满 */
.app--present {
  background: #000;
}

.app--present:fullscreen {
  background: #000;
}

.app--present:-webkit-full-screen {
  background: #000;
}

.app__body {
  flex: 1;
  display: flex;
  overflow: hidden;
  min-height: 0;
}

.app__body--present {
  /* 预览区占满整个区域 */
}

.app__body--present :deep(.preview) {
  background: #000;
}

.app__body--present :deep(.preview__main) {
  gap: 0;
  padding: 0;
}

.app__body--present :deep(.preview__nav) {
  display: none;
}

.app__body--present :deep(.preview__present) {
  width: 100%;
  height: 100%;
}

.app__body--present :deep(.preview__present .slide) {
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: 100%;
  aspect-ratio: 16 / 9;
  box-shadow: none;
  border-radius: 0;
}
</style>
