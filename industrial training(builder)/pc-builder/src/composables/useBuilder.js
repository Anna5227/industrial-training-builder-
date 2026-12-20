import { reactive, ref, computed, watch, onMounted } from 'vue'
import { PARTS, CATEGORIES } from '../data/parts'
import { RULES } from '../rules/rules'
import { calcPrice, calcTdp } from '../utils/helpers'

const BUDGET = 150000
const STORAGE_KEY = 'pc-builder-builds'

export function useBuilder() {
  const selection = reactive({
    cpu: null, motherboard: null, gpu: null, ram: null, storage: null, psu: null, case: null
  })
  const savedBuilds = ref([])
  const toast = ref(null)
  let toastTimer

  /* ---------- computed ---------- */
  const totalPrice = computed(() => calcPrice(selection))
  const totalTdpVal = computed(() => calcTdp(selection))
  const recommendedPsu = computed(() => Math.ceil(totalTdpVal.value * 1.3 / 50) * 50)
  const budgetExceeded = computed(() => totalPrice.value > BUDGET)

  const conflicts = computed(() => {
    const list = []
    for (const rule of RULES) {
      const res = rule.check(selection)
      if (res) list.push({ rule, res })
    }
    return list
  })
  const errors = computed(() => conflicts.value.filter(c => c.res.type === 'error'))

  const progress = computed(() => {
    const required = CATEGORIES.filter(c => c.required)
    const filled = required.filter(c => selection[c.id]).length
    return { filled, total: required.length, percent: Math.round(filled / required.length * 100) }
  })

  // Главный движок: для каждой опции считаем прогнозный статус
  const optionStates = computed(() => {
    const map = {}
    for (const cat of CATEGORIES) {
      map[cat.id] = {}
      for (const opt of cat.options) {
        if (selection[cat.id] === opt.id) {
          map[cat.id][opt.id] = { status: 'selected', reason: '' }
          continue
        }
        const test = { ...selection, [cat.id]: opt.id }
        let status = 'available', reason = ''
        for (const rule of RULES) {
          if (!rule.categories.includes(cat.id)) continue
          const res = rule.check(test)
          if (res && res.type === 'error') {
            status = 'incompatible'
            reason = res.message
            break
          }
        }
        map[cat.id][opt.id] = { status, reason }
      }
    }
    return map
  })

  /* ---------- methods ---------- */
  function conflictForCategory(catId) {
    return conflicts.value.find(c => c.res.type === 'error' && c.rule.categories.includes(catId)) || null
  }

  function toggle(catId, optId) {
    if (selection[catId] === optId) { selection[catId] = null; return }
    const prev = optionStates.value[catId][optId]
    selection[catId] = optId
    if (prev.status === 'incompatible') {
      showToast('⚠️ Конфликт: ' + prev.reason)
    }
  }

  function resetAll() {
    for (const c of CATEGORIES) selection[c.id] = null
    showToast('Конфигурация сброшена')
  }

  function saveBuild() {
    if (!Object.values(selection).some(Boolean)) {
      showToast('Выберите хотя бы один компонент')
      return
    }
    const name = prompt('Название сборки:', `Сборка ${savedBuilds.value.length + 1}`)
    if (!name) return
    savedBuilds.value.push({
      name,
      date: new Date().toLocaleDateString('ru-RU'),
      price: totalPrice.value,
      selection: { ...selection }
    })
    persistSaved()
    showToast('Сборка сохранена')
  }

  function loadBuild(b) {
    for (const c of CATEGORIES) selection[c.id] = b.selection[c.id] || null
    showToast(`Загружена сборка «${b.name}»`)
  }

  function deleteBuild(i) {
    savedBuilds.value.splice(i, 1)
    persistSaved()
  }

  function share() {
    const params = new URLSearchParams()
    for (const c of CATEGORIES) if (selection[c.id]) params.set(c.id, selection[c.id])
    const url = `${location.origin}${location.pathname}${params.toString() ? '?' + params : ''}`
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url)
        .then(() => showToast('Ссылка скопирована в буфер'))
        .catch(() => prompt('Скопируйте ссылку:', url))
    } else {
      prompt('Скопируйте ссылку:', url)
    }
  }

  function showToast(msg) {
    toast.value = msg
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => toast.value = null, 2800)
  }

  /* ---------- персистентность ---------- */
  function loadFromUrl() {
    const params = new URLSearchParams(location.search)
    for (const cat of CATEGORIES) {
      const val = params.get(cat.id)
      if (val && PARTS[cat.id].options.some(o => o.id === val)) {
        selection[cat.id] = val
      }
    }
  }

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) savedBuilds.value = JSON.parse(raw)
    } catch (e) {}
  }

  function persistSaved() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(savedBuilds.value)) } catch (e) {}
  }

  watch(selection, () => {
    const params = new URLSearchParams()
    for (const c of CATEGORIES) if (selection[c.id]) params.set(c.id, selection[c.id])
    const url = params.toString() ? `${location.pathname}?${params}` : location.pathname
    history.replaceState(null, '', url)
  }, { deep: true })

  onMounted(() => { loadFromUrl(); loadSaved() })

  return {
    categories: CATEGORIES,
    selection,
    savedBuilds,
    toast,
    totalPrice,
    totalTdpVal,
    recommendedPsu,
    budgetExceeded,
    conflicts,
    errors,
    progress,
    optionStates,
    BUDGET,
    conflictForCategory,
    toggle,
    resetAll,
    saveBuild,
    loadBuild,
    deleteBuild,
    share,
  }
}