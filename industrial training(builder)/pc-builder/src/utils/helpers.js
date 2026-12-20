import { PARTS } from '../data/parts'

export function getPart(catId, optId) {
  if (!optId || !PARTS[catId]) return null
  return PARTS[catId].options.find(o => o.id === optId) || null
}

export function calcTdp(sel) {
  let t = 50
  const cpu = getPart('cpu', sel.cpu)
  const gpu = getPart('gpu', sel.gpu)
  if (cpu) t += cpu.tdp
  if (gpu) t += gpu.tdp
  return t
}

export function calcPrice(sel) {
  let sum = 0
  for (const cat of Object.values(PARTS)) {
    const opt = getPart(cat.id, sel[cat.id])
    if (opt) sum += opt.price || 0
  }
  return sum
}

export function formatPrice(v) {
  return (v ?? 0).toLocaleString('ru-RU') + ' ₽'
}

export function buildSummary(sel) {
  const cpu = getPart('cpu', sel.cpu)
  const gpu = getPart('gpu', sel.gpu)
  return [cpu?.name, gpu?.name].filter(Boolean).join(' + ') || '—'
}