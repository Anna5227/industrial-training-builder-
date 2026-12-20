<script setup>
defineEmits(['reset', 'save', 'share'])
</script>

<template>
  <header class="header">
    <div class="logo">🖥️ <span>PC Builder</span></div>
    <div class="header-actions">
      <button class="btn" @click="$emit('reset')">↺ Сбросить</button>
      <button class="btn" @click="$emit('save')">💾 Сохранить</button>
      <button class="btn primary" @click="$emit('share')">🔗 Поделиться</button>
    </div>
  </header>
</template>