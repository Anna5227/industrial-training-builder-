import { getPart, calcTdp } from '../utils/helpers'

export const RULES = [
  {
    id: 'cpu-socket',
    categories: ['cpu', 'motherboard'],
    check(sel) {
      const cpu = getPart('cpu', sel.cpu)
      const mb  = getPart('motherboard', sel.motherboard)
      if (!cpu || !mb) return null
      if (cpu.socket !== mb.socket) {
        return { type:'error',
          message:`Сокет ${cpu.socket} (${cpu.name}) не совпадает с сокетом платы ${mb.socket} (${mb.name})` }
      }
      return null
    }
  },
  {
    id: 'ram-type',
    categories: ['ram', 'motherboard'],
    check(sel) {
      const ram = getPart('ram', sel.ram)
      const mb  = getPart('motherboard', sel.motherboard)
      if (!ram || !mb) return null
      if (ram.type !== mb.ramType) {
        return { type:'error',
          message:`Память ${ram.type} не поддерживается платой ${mb.name} (нужна ${mb.ramType})` }
      }
      return null
    }
  },
  {
    id: 'mb-form',
    categories: ['case', 'motherboard'],
    check(sel) {
      const mb = getPart('motherboard', sel.motherboard)
      const cs = getPart('case', sel.case)
      if (!mb || !cs) return null
      if (!cs.forms.includes(mb.form)) {
        return { type:'error',
          message:`Плата ${mb.form} (${mb.name}) не помещается в корпус ${cs.name}` }
      }
      return null
    }
  },
  {
    id: 'gpu-length',
    categories: ['gpu', 'case'],
    check(sel) {
      const gpu = getPart('gpu', sel.gpu)
      const cs  = getPart('case', sel.case)
      if (!gpu || !cs) return null
      if (gpu.length > cs.maxGpu) {
        return { type:'error',
          message:`Видеокарта ${gpu.name} (${gpu.length} мм) не помещается в корпус (макс. ${cs.maxGpu} мм)` }
      }
      return null
    }
  },
  {
    id: 'psu-power',
    categories: ['psu', 'cpu', 'gpu'],
    check(sel) {
      const psu = getPart('psu', sel.psu)
      if (!psu) return null
      const need = calcTdp(sel)
      const rec  = Math.ceil(need * 1.3 / 50) * 50
      if (psu.power < need) {
        return { type:'error',
          message:`БП ${psu.power} Вт не тянет систему (~${need} Вт). Нужен минимум ${need} Вт, рекомендуется ${rec} Вт` }
      }
      if (psu.power < rec) {
        return { type:'warning',
          message:`БП ${psu.power} Вт работает почти на пределе. Рекомендуется ${rec} Вт` }
      }
      return null
    }
  },
  {
    id: 'igpu',
    categories: ['gpu', 'cpu'],
    check(sel) {
      const cpu = getPart('cpu', sel.cpu)
      if (!cpu || sel.gpu || cpu.igpu) return null
      const requiredFilled = ['cpu','motherboard','ram','storage','psu','case'].every(k => sel[k])
      if (!requiredFilled) return null
      return { type:'warning',
        message:`У ${cpu.name} нет встроенной графики — без видеокарты изображение не выведется` }
    }
  },
]