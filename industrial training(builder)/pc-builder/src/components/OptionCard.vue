<script setup>
import { formatPrice } from '../utils/helpers'

defineProps({
  option:          { type: Object, required: true },
  state:           { type: Object, required: true },
  selected:        { type: Boolean, default: false },
  conflictMessage: { type: String, default: null }
})
defineEmits(['click'])
</script>

<template>
  <button
    class="option"
    :class="[state.status, { conflict: selected && conflictMessage }]"
    @click="$emit('click')"
  >
    <div class="opt-name">{{ option.name }}</div>
    <div class="opt-desc">{{ option.desc }}</div>
    <div class="opt-meta">
      <span class="opt-price">{{ formatPrice(option.price) }}</span>
      <span v-if="option.tdp"    class="opt-tag">{{ option.tdp }} Вт</span>
      <span v-if="option.socket" class="opt-tag">{{ option.socket }}</span>
      <span v-if="option.ramType" class="opt-tag">{{ option.ramType }}</span>
      <span v-if="option.form"   class="opt-tag">{{ option.form }}</span>
      <span v-if="option.type"   class="opt-tag">{{ option.type }}</span>
      <span v-if="option.power"  class="opt-tag">{{ option.power }} Вт</span>
      <span v-if="option.length" class="opt-tag">{{ option.length }} мм</span>
    </div>

    <div v-if="state.status === 'incompatible'" class="opt-warning">
      ⛔ {{ state.reason }}
    </div>
    <div v-if="conflictMessage" class="opt-warning">
      ⛔ {{ conflictMessage }}
    </div>
  </button>
</template>