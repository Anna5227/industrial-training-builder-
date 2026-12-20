export const PARTS = {
  cpu: {
    id: 'cpu', name: 'Процессор', icon: '🧠', required: true,
    hint: 'Сердце системы. Определяет сокет материнской платы и энергопотребление.',
    options: [
      { id:'i3-13100f', name:'Intel Core i3-13100F', socket:'LGA1700', tdp:60,  igpu:false, price:9000,  desc:'6 ядер / 12 потоков' },
      { id:'i5-13400f', name:'Intel Core i5-13400F', socket:'LGA1700', tdp:65,  igpu:false, price:17000, desc:'10 ядер / 16 потоков' },
      { id:'i7-13700k', name:'Intel Core i7-13700K', socket:'LGA1700', tdp:125, igpu:true,  price:35000, desc:'16 ядер / 24 потока' },
      { id:'i9-14900k', name:'Intel Core i9-14900K', socket:'LGA1700', tdp:253, igpu:true,  price:65000, desc:'24 ядра / 32 потока' },
      { id:'r5-5600',   name:'AMD Ryzen 5 5600',     socket:'AM4',     tdp:65,  igpu:false, price:12000, desc:'6 ядер / 12 потоков' },
      { id:'r7-5800x3d',name:'AMD Ryzen 7 5800X3D',  socket:'AM4',     tdp:105, igpu:false, price:28000, desc:'8 ядер / 16 потоков' },
      { id:'r5-7600',   name:'AMD Ryzen 5 7600',     socket:'AM5',     tdp:65,  igpu:true,  price:20000, desc:'6 ядер / 12 потоков' },
      { id:'r7-7700',   name:'AMD Ryzen 7 7700',     socket:'AM5',     tdp:65,  igpu:true,  price:30000, desc:'8 ядер / 16 потоков' },
      { id:'r9-7950x',  name:'AMD Ryzen 9 7950X',    socket:'AM5',     tdp:170, igpu:true,  price:55000, desc:'16 ядер / 32 потока' },
    ]
  },
  motherboard: {
    id:'motherboard', name:'Материнская плата', icon:'🧩', required:true,
    hint:'Связывает компоненты. Важны сокет, тип памяти и форм-фактор.',
    options: [
      { id:'h610m',   name:'MSI PRO H610M-E',      socket:'LGA1700', ramType:'DDR4', form:'mATX', price:7000,  desc:'Бюджетная LGA1700' },
      { id:'b760m',   name:'ASUS PRIME B760M-K D4',socket:'LGA1700', ramType:'DDR4', form:'mATX', price:14000, desc:'B760, DDR4' },
      { id:'z790',    name:'MSI MPG Z790 EDGE',    socket:'LGA1700', ramType:'DDR5', form:'ATX',  price:28000, desc:'Z790, DDR5, ATX' },
      { id:'b550m',   name:'ASRock B550M-HDV',     socket:'AM4',     ramType:'DDR4', form:'mATX', price:9000,  desc:'Бюджетная AM4' },
      { id:'b550-t',  name:'MSI MAG B550 TOMAHAWK',socket:'AM4',     ramType:'DDR4', form:'ATX',  price:16000, desc:'Надёжная AM4' },
      { id:'b650m',   name:'ASUS PRIME B650M-A',   socket:'AM5',     ramType:'DDR5', form:'mATX', price:17000, desc:'AM5, DDR5' },
      { id:'x670e',   name:'MSI MPG X670E CARBON', socket:'AM5',     ramType:'DDR5', form:'ATX',  price:35000, desc:'Топовая AM5' },
    ]
  },
  gpu: {
    id:'gpu', name:'Видеокарта', icon:'🎮', required:false,
    hint:'Опционально. Если не выбрать — используется встроенная графика CPU (если есть).',
    options: [
      { id:'rtx4060',  name:'NVIDIA RTX 4060',       length:200, tdp:115, price:32000, desc:'8 ГБ GDDR6' },
      { id:'rx7600',   name:'AMD Radeon RX 7600',    length:200, tdp:165, price:27000, desc:'8 ГБ GDDR6' },
      { id:'rtx4070s', name:'NVIDIA RTX 4070 Super', length:280, tdp:220, price:65000, desc:'12 ГБ GDDR6X' },
      { id:'rx7800xt', name:'AMD Radeon RX 7800 XT', length:280, tdp:263, price:55000, desc:'16 ГБ GDDR6' },
      { id:'rtx4090',  name:'NVIDIA RTX 4090',       length:336, tdp:450, price:180000, desc:'24 ГБ GDDR6X' },
    ]
  },
  ram: {
    id:'ram', name:'Оперативная память', icon:'💾', required:true,
    hint:'Тип памяти (DDR4 / DDR5) должен совпадать с материнской платой.',
    options: [
      { id:'ddr4-16', name:'DDR4 16 ГБ (2×8) 3200',  type:'DDR4', price:4000,  desc:'Базовый объём' },
      { id:'ddr4-32', name:'DDR4 32 ГБ (2×16) 3600', type:'DDR4', price:8000,  desc:'Оптимально для игр' },
      { id:'ddr5-16', name:'DDR5 16 ГБ (2×8) 5600',  type:'DDR5', price:7000,  desc:'Современный стандарт' },
      { id:'ddr5-32', name:'DDR5 32 ГБ (2×16) 6000', type:'DDR5', price:13000, desc:'Быстрая и ёмкая' },
      { id:'ddr5-64', name:'DDR5 64 ГБ (2×32) 6000', type:'DDR5', price:25000, desc:'Для тяжёлых задач' },
    ]
  },
  storage: {
    id:'storage', name:'Накопитель', icon:'💽', required:true,
    hint:'SSD NVMe даёт максимальную скорость загрузки системы.',
    options: [
      { id:'hdd-1tb',  name:'HDD 1 ТБ SATA',     type:'HDD',      price:3500,  desc:'Медленно, но дёшево' },
      { id:'ssd-512',  name:'SSD 512 ГБ SATA',   type:'SATA SSD', price:4000,  desc:'Быстрее HDD' },
      { id:'nvme-1tb', name:'SSD NVMe 1 ТБ',     type:'NVMe',     price:8000,  desc:'Оптимальный выбор' },
      { id:'nvme-2tb', name:'SSD NVMe 2 ТБ',     type:'NVMe',     price:16000, desc:'Много места' },
    ]
  },
  psu: {
    id:'psu', name:'Блок питания', icon:'🔌', required:true,
    hint:'Мощность должна покрывать энергопотребление с запасом ~30%.',
    options: [
      { id:'psu-450',  name:'450 Вт Bronze',   power:450,  price:3500,  desc:'Для офисных сборок' },
      { id:'psu-550',  name:'550 Вт Bronze',   power:550,  price:5000,  desc:'Для средних сборок' },
      { id:'psu-650',  name:'650 Вт Gold',     power:650,  price:8000,  desc:'Универсальный' },
      { id:'psu-750',  name:'750 Вт Gold',     power:750,  price:11000, desc:'Для игровых систем' },
      { id:'psu-850',  name:'850 Вт Gold',     power:850,  price:15000, desc:'Для мощных GPU' },
      { id:'psu-1000', name:'1000 Вт Platinum',power:1000, price:22000, desc:'Максимальная мощность' },
    ]
  },
  case: {
    id:'case', name:'Корпус', icon:'📦', required:true,
    hint:'Ограничивает форм-фактор платы и длину видеокарты.',
    options: [
      { id:'itx',  name:'Mini-ITX Cube', forms:['mITX'],             maxGpu:220, price:5000,  desc:'Компактный' },
      { id:'matx', name:'mATX Mid Tower',forms:['mATX','mITX'],      maxGpu:280, price:6000,  desc:'Небольшой' },
      { id:'atx',  name:'ATX Mid Tower', forms:['ATX','mATX','mITX'],maxGpu:320, price:9000,  desc:'Классика' },
      { id:'full', name:'Full Tower',    forms:['ATX','mATX','mITX'],maxGpu:400, price:15000, desc:'Просторный' },
    ]
  },
}

export const CATEGORIES = Object.values(PARTS)