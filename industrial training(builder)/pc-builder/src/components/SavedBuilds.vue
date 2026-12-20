<script setup>
import { formatPrice, buildSummary } from '../utils/helpers'

defineProps({
  builds: { type: Array, required: true }
})
defineEmits(['load', 'delete'])
</script>

<template>
  <div class="saved">
    <h4>Сохранённые сборки</h4>
    <div v-for="(b, i) in builds" :key="i" class="saved-item">
      <div>
        <div class="saved-name">{{ b.name }}</div>
        <div class="saved-meta">{{ formatPrice(b.price) }} · {{ b.date }}</div>
        <div class="saved-meta">{{ buildSummary(b.selection) }}</div>
      </div>
      <div class="saved-actions">
        <button @click="$emit('load', b)">Загрузить</button>
        <button @click="$emit('delete', i)">✕</button>
      </div>
    </div>
  </div>
</template>