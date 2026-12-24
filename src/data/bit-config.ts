/**
 * File: src/data/bit-config.ts
 * Purpose: Single source of truth for regional frequencies, LoRa presets, CB/PMR channel tables
 *          and test schedules used across Home, CheatSheet, Tests, PMR446 and CB pages.
 */

export const BIT_CONFIG_META = {
  version: 'v1.1',
  updatedAt: '24.12.2026',
  regionLabel: 'Bydgoszcz i Toruń (BiT)',
  corridorLabel: 'Solec Kujawski (DK10) · Zławieś Wielka (DK80)',
} as const

export interface PmrChannelDef {
  n: number
  mhz: string
  role: string
  tone?: 'sos' | 'test' | 'call' | 'backup' | 'mount'
  note?: string
}

/** All 16 PMR446 channels (12.5 kHz raster, 446.0–446.2 MHz, max 500 mW ERP) */
export const PMR_CHANNELS: PmrChannelDef[] = [
  { n: 1, mhz: '446.00625', role: 'SOS / alarmowy [zwyczaj]', tone: 'sos', note: 'Bez CTCSS/DCS! Nie zastępuje 112.' },
  { n: 2, mhz: '446.01875', role: 'Testy łączności [zwyczaj]', tone: 'test', note: 'Kanał podstawowy testów.' },
  { n: 3, mhz: '446.03125', role: 'Góry / szlaki [zwyczaj]', tone: 'mount', note: 'Często CTCSS 14 (107.2 Hz).' },
  { n: 4, mhz: '446.04375', role: 'Roboczy' },
  { n: 5, mhz: '446.05625', role: 'Roboczy' },
  { n: 6, mhz: '446.06875', role: 'Roboczy' },
  { n: 7, mhz: '446.08125', role: 'Roboczy' },
  { n: 8, mhz: '446.09375', role: 'Wywoławczy EU [zwyczaj]', tone: 'call', note: 'Po wywołaniu zmień kanał.' },
  { n: 9, mhz: '446.10625', role: 'Roboczy' },
  { n: 10, mhz: '446.11875', role: 'Roboczy' },
  { n: 11, mhz: '446.13125', role: 'Roboczy' },
  { n: 12, mhz: '446.14375', role: 'Zapas testów [zwyczaj]', tone: 'backup' },
  { n: 13, mhz: '446.15625', role: 'Roboczy' },
  { n: 14, mhz: '446.16875', role: 'Roboczy' },
  { n: 15, mhz: '446.18125', role: 'Roboczy' },
  { n: 16, mhz: '446.19375', role: 'Roboczy' },
]

export interface CbChannelDef {
  channel: string
  plMhz: string
  ceptMhz?: string
  mode: string
  label: string
  description: string
  tone?: 'sos' | 'amber' | 'cyan'
}

/** Key CB channels in Polish standard („zera”, .xx0) with CEPT („piątki”) reference */
export const CB_KEY_CHANNELS: CbChannelDef[] = [
  {
    channel: 'K9',
    plMhz: '27.060',
    ceptMhz: '27.065',
    mode: 'AM',
    label: 'Ratunkowy',
    description: '[ZWYCZAJ] Wyłącznie wzywanie pomocy (nie zastępuje 112)',
    tone: 'sos',
  },
  {
    channel: 'K19',
    plMhz: '27.180',
    ceptMhz: '27.185',
    mode: 'AM',
    label: 'Drogowy',
    description: '[ZWYCZAJ] Informacje o trasie, utrudnienia, mobilki',
    tone: 'amber',
  },
  {
    channel: 'K28',
    plMhz: '27.280',
    ceptMhz: '27.285',
    mode: 'AM/FM',
    label: 'Regionalny BiT',
    description: '[ZWYCZAJ] Wywoławczy Bydgoszcz, Toruń i stacje bazowe',
    tone: 'amber',
  },
  {
    channel: 'K20',
    plMhz: '27.200',
    ceptMhz: '27.205',
    mode: 'AM/FM',
    label: 'Lokalny',
    description: 'Rozmowy lokalne, testy sprzętu i anten',
  },
]

export const MESH_PRESETS = {
  subband: '869.40–869.65 MHz',
  dutyCycle: '≤ 10% (okno 1 h)',
  erpLimit: '500 mW ERP (29,14 dBm EIRP)',
  meshtastic: {
    region: 'EU_868',
    freqMhz: '869.525 MHz',
    preset: 'LONG_FAST',
    altPreset: 'MEDIUM_FAST',
    hopLimit: 3,
    summary: '869.525 MHz · LONG_FAST · hop 3',
  },
  meshcore: {
    regionCode: 'bzg',
    freqMhz: '869.618 MHz',
    bwKhz: '62.5 kHz',
    sf: 8,
    cr: 8,
    hashModeCli: 'set path.hash.mode 1',
    summary: '869.618 MHz · BW 62.5 · SF8 · 2B',
  },
} as const

export const TEST_SCHEDULE = {
  dates: [
    '13. dzień każdego miesiąca · 20:00',
    'Ostatnia sobota miesiąca · 20:00',
  ],
  pmrPrimary: 'PMR K2 (446.01875 MHz), zapas K12 (446.14375 MHz)',
  cbPrimary: 'CB K13 AM lub K11 USB (lokalna praktyka)',
  hamPrimary: '145.500 MHz FM (2 m) / 433.500 MHz FM (70 cm) — z pozwoleniem UKE',
} as const
