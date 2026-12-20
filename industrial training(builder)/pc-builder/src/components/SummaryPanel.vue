<script setup>
import { ref } from 'vue'
import { formatPrice } from '../utils/helpers'
import ConflictList from './ConflictList.vue'
import SelectedList from './SelectedList.vue'
import SavedBuilds from './SavedBuilds.vue'

defineProps({
  categories:     { type: Array, required: true },
  selection:      { type: Object, required: true },
  totalPrice:     { type: Number, required: true },
  totalTdp:       { type: Number, required: true },
  recommendedPsu: { type: Number, required: true },
  budgetExceeded: { type: Boolean, required: true },
  progress:       { type: Object, required: true },
  conflicts:      { type: Array, required: true },
  budget:         { type: Number, required: true },
  savedBuilds:    { type: Array, required: true }
})
defineEmits(['load-build', 'delete-build'])

const summaryOpen = ref(false)
</script>

<template>
  <aside class="summary" :class="{ open: summaryOpen }">
    <div class="summary-toggle" @click="summaryOpen = !summaryOpen">
      <div class="toggle-left">
        <span class="toggle-price">{{ formatPrice(totalPrice) }}</span>
        <span v-if="conflicts.filter(c => c.res.type === 'error').length" class="toggle-conflicts">
          ⛔ {{ conflicts.filter(c => c.res.type === 'error').length }}
        </span>
      </div>
      <span class="toggle-arrow">{{ summaryOpen ? '▼' : '▲' }}</span>
    </div>

    <div class="summary-body">
      <h3>Сводка сборки</h3>

      <div>
        <div class="progress-bar">
          <div class="progress-fill" :style="{ width: progress.percent + '%' }"></div>
        </div>
        <div class="progress-text">{{ progress.filled }} из {{ progress.total }} обязательных категорий</div>
      </div>

      <div>
        <div class="total-price">{{ formatPrice(totalPrice) }}</div>
        <div v-if="budgetExceeded" class="budget-warning">
          ⚠️ Бюджет превышен на {{ formatPrice(totalPrice - budget) }}
        </div>
      </div>

      <div class="stats">
        <div class="stat"><span>Потребление</span><b>{{ totalTdp }} Вт</b></div>
        <div class="stat"><span>Рекоменд. БП</span><b>{{ recommendedPsu }} Вт</b></div>
      </div>

      <SelectedList :categories="categories" :selection="selection" />

      <ConflictList :conflicts="conflicts" :progress="progress" />

      <SavedBuilds
        v-if="savedBuilds.length"
        :builds="savedBuilds"
        @load="$emit('load-build', $event)"
        @delete="$emit('delete-build', $event)"
      />
    </div>
  </aside>
</template>