import { describe, it, expect } from 'vitest'
import { retrieveAnswer, tokenize, expandTokensWithSynonyms } from './aiRetrievalEngine'

describe('tokenize', () => {
  it('should tokenize basic query', () => {
    const tokens = tokenize('What is the fee for B.Tech CSE?')
    expect(tokens).toContain('fee')
    expect(tokens).toContain('btech')
    expect(tokens).toContain('cse')
  })

  it('should handle typos', () => {
    const tokens = tokenize('what is the fess of cse in presidancy colg')
    expect(tokens).toContain('fees')
    expect(tokens).toContain('cse')
    expect(tokens).toContain('college')
  })

  it('should filter stopwords', () => {
    const tokens = tokenize('what is the fee for cse')
    expect(tokens).not.toContain('what')
    expect(tokens).not.toContain('is')
    expect(tokens).not.toContain('the')
    expect(tokens).not.toContain('for')
  })
})

describe('expandTokensWithSynonyms', () => {
  it('should expand fee synonyms', () => {
    const expanded = expandTokensWithSynonyms(['fee'])
    expect(expanded).toContain('fees')
    expect(expanded).toContain('tuition')
    expect(expanded).toContain('cost')
  })

  it('should expand hostel synonyms', () => {
    const expanded = expandTokensWithSynonyms(['hostel'])
    expect(expanded).toContain('hostels')
    expect(expanded).toContain('accommodation')
    expect(expanded).toContain('dorm')
  })
})

describe('retrieveAnswer', () => {
  it('should handle greeting', () => {
    const result = retrieveAnswer('hello')
    expect(result.status).toBe('greeting')
    expect(result.confidence).toBe(1.0)
  })

  it('should handle empty query', () => {
    const result = retrieveAnswer('')
    expect(result.status).toBe('empty')
  })

  it('should handle identity query', () => {
    const result = retrieveAnswer('who are you')
    expect(result.status).toBe('identity')
    expect(result.confidence).toBe(1.0)
  })

  it('should handle overview query', () => {
    const result = retrieveAnswer('about university')
    expect(result.status).toBe('overview')
    expect(result.confidence).toBe(1.0)
  })

  it('should handle gratitude', () => {
    const result = retrieveAnswer('thank you')
    expect(result.status).toBe('gratitude')
    expect(result.confidence).toBe(1.0)
  })

  it('should handle acknowledgement', () => {
    const result = retrieveAnswer('ok')
    expect(result.status).toBe('acknowledgement')
    expect(result.confidence).toBe(1.0)
  })

  it('should handle farewell', () => {
    const result = retrieveAnswer('bye')
    expect(result.status).toBe('farewell')
    expect(result.confidence).toBe(1.0)
  })

  it('should handle help', () => {
    const result = retrieveAnswer('help')
    expect(result.status).toBe('help')
    expect(result.confidence).toBe(1.0)
  })

  it('should handle fallback for unknown query', () => {
    const result = retrieveAnswer('What is the meaning of life according to aliens?')
    expect(result.status).toBe('fallback')
    expect(result.answer).toContain('could not locate')
  })
})