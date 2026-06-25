import { createApp } from 'vue';
import App from './App.vue';
import './styles/global.css';

// KaTeX 样式
import 'katex/dist/katex.min.css';
// highlight.js 主题
import 'highlight.js/styles/github.css';

createApp(App).mount('#app');
