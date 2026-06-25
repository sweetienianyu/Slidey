<template>
  <div class="editor">
    <div class="editor__header">
      <span class="editor__title">Markdown 编辑器</span>
    </div>
    <textarea
      ref="textareaRef"
      :value="modelValue"
      class="editor__textarea"
      spellcheck="false"
      placeholder="在此输入 Markdown...&#10;使用 --- 分隔幻灯片&#10;支持 $...$ 行内公式 和 $$...$$ 块级公式"
      @input="onInput"
    ></textarea>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  }
});

const emit = defineEmits(['update:modelValue']);

const textareaRef = ref(null);

const onInput = (e) => {
  emit('update:modelValue', e.target.value);
};
</script>

<style scoped>
.editor {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #fafafa;
  border-right: 1px solid #e0e0e0;
}

.editor__header {
  padding: 10px 16px;
  background: #f0f0f0;
  border-bottom: 1px solid #e0e0e0;
  font-size: 13px;
  color: #666;
  font-weight: 600;
}

.editor__textarea {
  flex: 1;
  width: 100%;
  padding: 16px 20px;
  border: none;
  outline: none;
  resize: none;
  font-family: 'SF Mono', 'Monaco', 'Consolas', monospace;
  font-size: 14px;
  line-height: 1.7;
  color: #2c3e50;
  background: transparent;
  tab-size: 2;
}
</style>
