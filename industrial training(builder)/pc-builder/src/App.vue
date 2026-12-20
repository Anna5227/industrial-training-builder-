<script setup>
import { useBuilder } from './composables/useBuilder'
import AppHeader from './components/AppHeader.vue'
import CategoryCard from './components/CategoryCard.vue'
import SummaryPanel from './components/SummaryPanel.vue'
import ToastMessage from './components/ToastMessage.vue'

const {
  categories, selection, optionStates, conflictForCategory, toggle,
  resetAll, saveBuild, share,
  totalPrice, totalTdpVal, recommendedPsu, budgetExceeded,
  progress, conflicts, savedBuilds, BUDGET,
  loadBuild, deleteBuild, toast
} = useBuilder()
</script>

<template>
  <AppHeader @reset="resetAll" @save="saveBuild" @share="share" />

  <div class="layout">
    <main class="workspace">
      <CategoryCard
        v-for="cat in categories"
        :key="cat.id"
        :category="cat"
        :selection="selection[cat.id]"
        :option-states="optionStates[cat.id]"
        :conflict="conflictForCategory(cat.id)"
        @select="(optId) => toggle(cat.id, optId)"
      />
    </main>

    <SummaryPanel
      :categories="categories"
      :selection="selection"
      :total-price="totalPrice"
      :total-tdp="totalTdpVal"
      :recommended-psu="recommendedPsu"
      :budget-exceeded="budgetExceeded"
      :progress="progress"
      :conflicts="conflicts"
      :budget="BUDGET"
      :saved-builds="savedBuilds"
      @load-build="loadBuild"
      @delete-build="deleteBuild"
    />
  </div>

  <ToastMessage :message="toast" />
</template>