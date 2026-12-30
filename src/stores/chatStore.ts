import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ChatMessage, ChatState } from '@/types'

interface ChatStore extends ChatState {
  addMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => void
  setMessages: (messages: ChatMessage[]) => void
  setIsTyping: (isTyping: boolean) => void
  setInputValue: (value: string) => void
  setCurrentQuery: (query: string) => void
  clearChat: () => void
  exportChat: () => string
  lastTopicContext: string
  setLastTopicContext: (context: string) => void
  feedbackGiven: Record<number, 'up' | 'down'>
  setFeedback: (messageId: number, feedback: 'up' | 'down') => void
  copiedId: number | null
  setCopiedId: (id: number | null) => void
  speakingId: number | null
  setSpeakingId: (id: number | null) => void
  selectedCategory: string
  setSelectedCategory: (category: string) => void
}

const initialMessages: ChatMessage[] = [
  {
    id: 1,
    sender: 'assistant',
    text: "Hi! 👋 How can I help you today?\n\nAsk me anything about admissions, courses, fee structures, hostels, or campus directions at Presidency University.",
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    status: 'greeting'
  }
]

export const useChatStore = create<ChatStore>()(
  persist(
    (set, get) => ({
      messages: initialMessages,
      isTyping: false,
      inputValue: '',
      currentQuery: '',
      lastTopicContext: '',
      feedbackGiven: {},
      copiedId: null,
      speakingId: null,
      selectedCategory: 'All',

      addMessage: (message) => set((state) => ({
        messages: [
          ...state.messages,
          {
            ...message,
            id: Date.now(),
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]
      })),

      setMessages: (messages) => set({ messages }),

      setIsTyping: (isTyping) => set({ isTyping }),

      setInputValue: (inputValue) => set({ inputValue }),

      setCurrentQuery: (currentQuery) => set({ currentQuery }),

      clearChat: () => set({
        messages: initialMessages,
        feedbackGiven: {},
        lastTopicContext: '',
        speakingId: null,
        copiedId: null
      }),

      exportChat: () => {
        const { messages } = get()
        return messages.map((m: ChatMessage) => {
          const sender = m.sender === 'user' ? 'User' : 'College FAQ Chatbot'
          return `[${m.timestamp}] ${sender}:\n${m.text}\n${m.sourceUrl ? `Source: ${m.sourceUrl}\n` : ''}`
        }).join('\n----------------------------------------\n\n')
      },

      setLastTopicContext: (lastTopicContext) => set({ lastTopicContext }),

      setFeedback: (messageId, feedback) => set((state) => ({
        feedbackGiven: { ...state.feedbackGiven, [messageId]: feedback }
      })),

      setCopiedId: (copiedId) => set({ copiedId }),

      setSpeakingId: (speakingId) => set({ speakingId }),

      setSelectedCategory: (selectedCategory) => set({ selectedCategory })
    }),
    {
      name: 'campusmate-chat-storage',
      partialize: (state) => ({
        messages: state.messages.slice(-50), // Keep last 50 messages
        lastTopicContext: state.lastTopicContext,
        selectedCategory: state.selectedCategory,
        feedbackGiven: state.feedbackGiven
      })
    }
  )
)