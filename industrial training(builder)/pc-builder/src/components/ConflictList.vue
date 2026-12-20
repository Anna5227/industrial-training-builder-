<script setup>
defineProps({
  conflicts: { type: Array, required: true },
  progress:  { type: Object, required: true }
})
</script>

<template>
  <div class="conflicts">
    <h4>Проверка совместимости</h4>
    <div v-for="c in conflicts" :key="c.rule.id" class="conflict" :class="c.res.type">
      {{ c.res.type === 'error' ? '⛔' : '⚠️' }} {{ c.res.message }}
    </div>
    <div v-if="!conflicts.length && progress.percent === 100" class="conflict ok">
      ✅ Все компоненты совместимы
    </div>
  </div>
</template>