// Utilidad centralizada de voz cálida tipo maestra + sonidos suaves Web Audio

export type VoiceMood = 'ask' | 'celebrate' | 'encourage' | 'neutral'

const FEMALE_NAME_HINTS = [
  'dalia',
  'camila',
  'salome',
  'paloma',
  'catalina',
  'elena',
  'elvira',
  'ximena',
  'valeria',
  'valentina',
  'sofia',
  'paulina',
  'monica',
  'marisol',
  'luciana',
  'isabella',
  'sabina',
  'helena',
  'laura',
  'maria',
  'andrea',
]

const MALE_OR_ROBOTIC_HINTS = [
  'pablo',
  'jorge',
  'raul',
  'diego',
  'alvaro',
  'carlos',
  'tomas',
  'emilio',
  'espeak',
]

let cachedVoice: SpeechSynthesisVoice | null = null
let speechSeq = 0
let chunkTimer: number | null = null
let audioCtx: AudioContext | null = null

function scoreVoice(v: SpeechSynthesisVoice): number {
  const lang = v.lang.toLowerCase()
  if (!lang.startsWith('es')) return -1000

  const name = v.name.toLowerCase()
  let score = 0

  // Prioridad máxima: voces neuronales / naturales online (Edge / Chrome moderno)
  if (name.includes('natural') || name.includes('neural')) score += 260
  if (name.includes('online')) score += 120
  if (name.includes('google') && lang.includes('es')) score += 170
  if (!v.localService) score += 90

  // Preferir voz femenina cálida de maestra
  if (FEMALE_NAME_HINTS.some(h => name.includes(h))) score += 85
  if (MALE_OR_ROBOTIC_HINTS.some(h => name.includes(h))) score -= 140

  // Preferir acentos suaves latinoamericanos o español neutro
  if (
    lang.includes('es-mx') ||
    lang.includes('es-pe') ||
    lang.includes('es-co') ||
    lang.includes('es-us') ||
    lang.includes('es-419') ||
    lang.includes('es-ar')
  ) {
    score += 40
  } else if (lang.includes('es-es')) {
    score += 20
  }

  return score
}

function pickBestTeacherVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null
  const voices = window.speechSynthesis.getVoices()
  if (!voices.length) return cachedVoice

  let best: SpeechSynthesisVoice | null = null
  let bestScore = -999

  for (const v of voices) {
    const s = scoreVoice(v)
    if (s > bestScore) {
      bestScore = s
      best = v
    }
  }

  if (best) cachedVoice = best
  return cachedVoice
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  pickBestTeacherVoice()
  window.speechSynthesis.addEventListener?.('voiceschanged', () => {
    cachedVoice = null
    pickBestTeacherVoice()
  })
}

function cleanTextForSpeech(raw: string): string {
  // Quitar emojis sueltos para que no corte el ritmo ni diga símbolos raros
  return raw
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function splitNaturalChunks(text: string): string[] {
  const cleaned = cleanTextForSpeech(text)
  if (!cleaned) return []

  // Dividir en frases cortas por signos de cierre para dar pausas humanas
  const parts = cleaned
    .split(/(?<=[.!?])\s+/)
    .map(p => p.trim())
    .filter(Boolean)

  return parts.length > 0 ? parts : [cleaned]
}

function getMoodParams(mood: VoiceMood, isNeural: boolean) {
  // Las voces neuronales suenan mucho más naturales sin exagerar el pitch
  const pitchBoost = isNeural ? 0.03 : 0.1
  switch (mood) {
    case 'celebrate':
      return { rate: isNeural ? 1.03 : 1.0, pitch: 1.06 + pitchBoost }
    case 'ask':
      return { rate: isNeural ? 0.99 : 0.96, pitch: 1.03 + pitchBoost }
    case 'encourage':
      return { rate: isNeural ? 0.97 : 0.95, pitch: 1.02 + pitchBoost }
    default:
      return { rate: isNeural ? 1.0 : 0.96, pitch: 1.02 + pitchBoost }
  }
}

export function stopTeacherVoice() {
  speechSeq++
  if (chunkTimer !== null) {
    clearTimeout(chunkTimer)
    chunkTimer = null
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel()
  }
}

export function speakTeacher(text: string, mood: VoiceMood = 'neutral') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return

  stopTeacherVoice()
  const seq = speechSeq
  const chunks = splitNaturalChunks(text)
  if (chunks.length === 0) return

  const voice = pickBestTeacherVoice()
  const voiceName = voice?.name.toLowerCase() ?? ''
  const isNeural =
    voiceName.includes('natural') ||
    voiceName.includes('neural') ||
    voiceName.includes('google') ||
    (voice ? !voice.localService : false)

  const { rate, pitch } = getMoodParams(mood, isNeural)

  const speakNext = (idx: number) => {
    if (seq !== speechSeq || idx >= chunks.length) return

    const u = new SpeechSynthesisUtterance(chunks[idx])
    if (voice) {
      u.voice = voice
      u.lang = voice.lang
    } else {
      u.lang = 'es-MX'
    }
    u.rate = rate
    u.pitch = pitch
    u.volume = 0.96

    u.onend = () => {
      if (seq !== speechSeq || idx + 1 >= chunks.length) return
      chunkTimer = window.setTimeout(() => speakNext(idx + 1), 95)
    }

    window.speechSynthesis.speak(u)
  }

  speakNext(0)
}

const ENCOURAGE_PHRASES = [
  '¡Casi casi! Inténtalo otra vez.',
  '¡Tú puedes! Prueba con otra opción.',
  '¡Uy, casi! Vamos a intentar de nuevo.',
  '¡Ánimo campeón! Inténtalo otra vez.',
]

export function speakEncourage(customHint?: string) {
  const phrase =
    customHint || ENCOURAGE_PHRASES[Math.floor(Math.random() * ENCOURAGE_PHRASES.length)]
  speakTeacher(phrase, 'encourage')
}

// ── Sonidos suaves musicales (Web Audio API) ─────────────────────────────────
function getAudioCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!audioCtx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (Ctor) audioCtx = new Ctor()
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

function playTone(freq: number, startOffset: number, duration: number, gainPeak = 0.08) {
  const ctx = getAudioCtx()
  if (!ctx) return

  const now = ctx.currentTime + startOffset
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = 'sine'
  osc.frequency.setValueAtTime(freq, now)

  gain.gain.setValueAtTime(0.001, now)
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.025)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

  osc.connect(gain)
  gain.connect(ctx.destination)

  osc.start(now)
  osc.stop(now + duration + 0.02)
}

export function playSuccessChime() {
  // Arpegio suave de campana alegre (Do5 - Mi5 - Sol5)
  playTone(523.25, 0, 0.22, 0.07)
  playTone(659.25, 0.08, 0.24, 0.07)
  playTone(783.99, 0.16, 0.34, 0.08)
}

export function playWrongChime() {
  // Toque suave amigable (Sol4 -> Mi4)
  playTone(392.0, 0, 0.14, 0.05)
  playTone(329.63, 0.1, 0.2, 0.05)
}
