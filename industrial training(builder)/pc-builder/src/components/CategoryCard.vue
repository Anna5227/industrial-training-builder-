<script setup>
import { computed } from 'vue'
import OptionCard from './OptionCard.vue'

const props = defineProps({
  category:     { type: Object, required: true },
  selection:    { type: String, default: null },
  optionStates: { type: Object, required: true },
  conflict:     { type: Object, default: null }
})
defineEmits(['select'])

const isComplete = computed(() => !!props.selection)
const hasConflict = computed(() => !!props.conflict)
</script>

<template>
  <section class="category" :class="{ complete: isComplete, 'has-conflict': hasConflict }">
    <div class="cat-head">
      <div class="cat-title">
        <span class="cat-icon">{{ category.icon }}</span>
        <h2>{{ category.name }}</h2>
        <span v-if="category.required" class="badge required">обязательно</span>
        <span v-else class="badge optional">опционально</span>
        <span v-if="selection" class="badge done">✓ выбрано</span>
      </div>
      <p class="cat-hint">{{ category.hint }}</p>
    </div>

    <div class="options">
      <OptionCard
        v-for="opt in category.options"
        :key="opt.id"
        :option="opt"
        :state="optionStates[opt.id]"
        :selected="selection === opt.id"
        :conflict-message="selection === opt.id && conflict ? conflict.res.message : null"
        @click="$emit('select', opt.id)"
      />
    </div>
  </section>
</template>