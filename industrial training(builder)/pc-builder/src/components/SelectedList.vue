<script setup>
import { getPart } from '../utils/helpers'

defineProps({
  categories: { type: Array, required: true },
  selection:  { type: Object, required: true }
})
</script>

<template>
  <div class="selected-list">
    <div v-for="cat in categories" :key="cat.id" class="sel-row">
      <span class="sel-cat">{{ cat.icon }} {{ cat.name }}</span>
      <span class="sel-val" :class="{ empty: !selection[cat.id] }">
        {{ selection[cat.id]
            ? getPart(cat.id, selection[cat.id]).name
            : (cat.required ? 'не выбрано' : '—') }}
      </span>
    </div>
  </div>
</template>