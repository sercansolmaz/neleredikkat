// Arama metinleri yalnızca sabit seçeneklerden gelir. Kullanıcı girdisi URL'ye eklenmez.
export const TOOL_SEARCHES = {
  'televizyon-alirken': {
    32: '32 inç televizyon', 40: '40 inç televizyon', 43: '43 inç televizyon',
    50: '50 inç televizyon', 55: '55 inç televizyon', 65: '65 inç televizyon',
    75: '75 inç televizyon', 85: '85 inç televizyon', 98: '98 inç televizyon'
  },
  'klima-alirken': {
    9000: '9000 BTU klima', 12000: '12000 BTU klima',
    18000: '18000 BTU klima', 24000: '24000 BTU klima'
  },
  'bulasik-makinesi-alirken': {
    compact: '6 kişilik tezgah üstü bulaşık makinesi',
    slim: '45 cm 10 kişilik bulaşık makinesi',
    standard: '60 cm 14 kişilik bulaşık makinesi',
    large: '16 kişilik bulaşık makinesi'
  },
  'espresso-makinesi-alirken': {
    auto: 'tam otomatik espresso makinesi', semi: 'yarı otomatik espresso makinesi',
    pod: 'kapsüllü espresso makinesi', manual: 'manuel espresso makinesi'
  },
  'mikrofon-alirken': {
    usbDynamic: 'USB dinamik mikrofon', usbCondenser: 'USB kondenser mikrofon',
    xlrDynamic: 'XLR dinamik mikrofon', xlrCondenser: 'XLR kondenser mikrofon'
  }
} as const;
