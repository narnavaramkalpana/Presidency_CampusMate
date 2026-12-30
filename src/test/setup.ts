import { vi } from 'vitest'
import { expect } from 'vitest'

// Extend expect with jest-dom matchers
expect.extend({})

// Mock Speech APIs
const SpeechRecognitionMock = class SpeechRecognition {
  continuous = false
  interimResults = false
  lang = 'en-IN'
  onstart: (() => void) | null = null
  onend: (() => void) | null = null
  onerror: (() => void) | null = null
  onresult: ((event: any) => void) | null = null
  start = vi.fn()
  stop = vi.fn()
}

;(globalThis as any).SpeechRecognition = SpeechRecognitionMock
;(globalThis as any).webkitSpeechRecognition = SpeechRecognitionMock

;(globalThis as any).speechSynthesis = {
  speak: vi.fn(),
  cancel: vi.fn(),
  getVoices: () => []
}

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn()
}
;(globalThis as any).localStorage = localStorageMock

// Mock clipboard
Object.assign(navigator, {
  clipboard: {
    writeText: vi.fn().mockResolvedValue(undefined)
  }
})