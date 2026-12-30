# Modernization Implementation Plan

## Phase 1: TypeScript + Modern Tooling Setup

### 1.1 Package.json Updates
```json
{
  "name": "campusmate-presidency",
  "private": true,
  "version": "2.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "lint": "oxlint && tsc --noEmit",
    "preview": "vite preview",
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage",
    "type-check": "tsc --noEmit",
    "format": "prettier --write .",
    "db:migrate": "node scripts/migrate-db.js"
  },
  "dependencies": {
    "react": "^19.3.1",
    "react-dom": "^19.3.1",
    "react-router-dom": "^7.5.0",
    "zustand": "^5.0.0",
    "@tanstack/react-query": "^5.50.0",
    "lucide-react": "^1.61.0",
    "tailwindcss": "^4.3.3",
    "@tailwindcss/vite": "^4.3.3",
    "idb": "^8.0.0"
  },
  "devDependencies": {
    "@cloudflare/vite-plugin": "^1.65.0",
    "@types/react": "^19.3.0",
    "@types/react-dom": "^19.3.0",
    "@vitejs/plugin-react": "^6.1.2",
    "oxlint": "^1.88.0",
    "typescript": "^5.6.0",
    "vite": "^8.3.4",
    "wrangler": "^4.152.0",
    "vitest": "^2.1.0",
    "@testing-library/react": "^16.0.0",
    "@testing-library/jest-dom": "^6.4.0",
    "jsdom": "^25.0.0",
    "prettier": "^3.3.0",
    "prettier-plugin-tailwindcss": "^0.6.0"
  }
}
```

### 1.2 TypeScript Configuration
```json
// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2022",
    "useDefineForClassFields": true,
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedSideEffectImports": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@components/*": ["src/components/*"],
      "@pages/*": ["src/pages/*"],
      "@services/*": ["src/services/*"],
      "@data/*": ["src/data/*"],
      "@hooks/*": ["src/hooks/*"],
      "@stores/*": ["src/stores/*"],
      "@types/*": ["src/types/*"]
    }
  },
  "include": ["src", "vite.config.ts"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

```json
// tsconfig.node.json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true,
    "strict": true
  },
  "include": ["vite.config.ts"]
}
```

### 1.3 Vite Config with Code Splitting
```typescript
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { cloudflare } from '@cloudflare/vite-plugin'
import { visualizer } from 'rollup-plugin-visualizer'

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    cloudflare(),
    visualizer({ 
      open: false, 
      filename: 'dist/stats.html',
      gzipSize: true,
      brotliSize: true
    })
  ],
  preview: {
    allowedHosts: true,
    host: true,
    port: 3001
  },
  server: {
    allowedHosts: true,
    host: true,
    port: 3001
  },
  build: {
    target: 'es2022',
    minify: 'esbuild',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-router': ['react-router-dom'],
          'vendor-query': ['@tanstack/react-query'],
          'vendor-state': ['zustand'],
          'vendor-icons': ['lucide-react'],
          'chat-engine': ['@/services/aiRetrievalEngine'],
        },
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name.split('.')
          const ext = info[info.length - 1]
          if (/\.(png|jpe?g|gif|svg|webp|avif)$/.test(assetInfo.name)) {
            return `assets/images/[name]-[hash].${ext}`
          }
          if (/\.(woff2?|eot|ttf|otf)$/.test(assetInfo.name)) {
            return `assets/fonts/[name]-[hash].${ext}`
          }
          return `assets/[ext]/[name]-[hash].${ext}`
        }
      }
    },
    chunkSizeWarningLimit: 500
  },
  resolve: {
    alias: {
      '@': '/src',
      '@components': '/src/components',
      '@pages': '/src/pages',
      '@services': '/src/services',
      '@data': '/src/data',
      '@hooks': '/src/hooks',
      '@stores': '/src/stores',
      '@types': '/src/types'
    }
  }
})
```

---

## Phase 2: Core Architecture Implementation

### 2.1 Type Definitions
```typescript
// src/types/index.ts

// Chat Types
export interface ChatMessage {
  id: number
  sender: 'user' | 'assistant'
  text: string
  timestamp: string
  category?: string
  confidence?: number
  status?: 'found' | 'fallback' | 'error' | 'greeting'
  sourceUrl?: string
  sourceTitle?: string
  lastVerifiedDate?: string
  relatedQuestions?: string[]
  waypointId?: string
  isCampusLocation?: boolean
}

export interface ChatState {
  messages: ChatMessage[]
  isTyping: boolean
  inputValue: string
  currentQuery: string
}

// AI Retrieval Types
export interface RetrievalOptions {
  lastTopic?: string
  preferredCategory?: string | null
}

export interface RetrievalResult {
  status: 'success' | 'fallback' | 'greeting' | 'identity' | 'overview' | 'gratitude' | 'acknowledgement' | 'farewell' | 'help' | 'empty' | 'error'
  answer: string
  confidence: number
  category: string
  matchedEntry?: KnowledgeEntry
  sourceUrl?: string
  sourceTitle?: string
  lastVerifiedDate?: string
  relatedQuestions?: string[]
  waypointId?: string
  isCampusLocation?: boolean
}

export interface KnowledgeEntry {
  id: number
  question: string
  answer: string
  category: string
  keywords: string[]
  sourceUrl?: string
  sourceTitle?: string
  lastVerifiedDate?: string
}

// Campus Map Types
export interface Waypoint {
  id: string
  name: string
  shortName: string
  category: string
  block: string
  floor: string
  icon: React.ComponentType<{ className?: string }>
  color: string
  coordinates: { x: number; y: number }
  timings: string
  description: string
  directions: string
  landmarks: string
  aiQuery: string
}

export interface CampusMapState {
  selectedWaypoint: Waypoint | null
  activeCategory: string
  searchQuery: string
  viewMode: 'map' | 'list'
  filteredWaypoints: Waypoint[]
}

// Theme Types
export type Theme = 'light' | 'dark'

export interface ThemeState {
  theme: Theme
  toggleTheme: () => void
  setTheme: (theme: Theme) => void
}

// Navigation Types
export interface NavLink {
  id: string
  label: string
  fullLabel?: string
}

export interface PageConfig {
  id: string
  title: string
  component: React.LazyExoticComponent<React.ComponentType<any>>
}

// User Types
export interface User {
  id: string
  name: string
  email?: string
  preferences: UserPreferences
}

export interface UserPreferences {
  theme: Theme
  language: string
  notifications: boolean
  chatHistory: boolean
}

// Admin Types
export interface AdminStats {
  totalQueries: number
  successfulQueries: number
  fallbackRate: number
  avgConfidence: number
  topCategories: { category: string; count: number }[]
  recentQueries: QueryLog[]
}

export interface QueryLog {
  id: string
  query: string
  response: string
  confidence: number
  status: string
  timestamp: Date
  userId?: string
}
```

### 2.2 State Management with Zustand
```typescript
// src/stores/chatStore.ts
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
        return messages.map(m => {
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
```

```typescript
// src/stores/themeStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Theme } from '@/types'

interface ThemeStore {
  theme: Theme
  toggleTheme: () => void
  setTheme: (theme: Theme) => void
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: 'light' as Theme,
      toggleTheme: () => set((state) => ({
        theme: state.theme === 'dark' ? 'light' : 'dark'
      })),
      setTheme: (theme) => set({ theme })
    }),
    {
      name: 'campusmate-theme-storage'
    }
  )
)
```

```typescript
// src/stores/uiStore.ts
import { create } from 'zustand'
import type { Waypoint } from '@/types'

interface UIState {
  // Modals
  isAIChatOpen: boolean
  isSearchOpen: boolean
  isMapOpen: boolean
  isExplainerOpen: boolean
  selectedMapWaypoint: string | null
  
  // Map
  selectedWaypoint: Waypoint | null
  activeCategory: string
  searchQuery: string
  viewMode: 'map' | 'list'
  filteredWaypoints: Waypoint[]
  
  // Mobile menu
  mobileMenuOpen: boolean
  moreDropdownOpen: boolean
  
  // Actions
  setAIChatOpen: (open: boolean) => void
  setSearchOpen: (open: boolean) => void
  setMapOpen: (open: boolean) => void
  setExplainerOpen: (open: boolean) => void
  setSelectedMapWaypoint: (waypoint: string | null) => void
  setSelectedWaypoint: (waypoint: Waypoint | null) => void
  setActiveCategory: (category: string) => void
  setSearchQuery: (query: string) => void
  setViewMode: (mode: 'map' | 'list') => void
  setFilteredWaypoints: (waypoints: Waypoint[]) => void
  setMobileMenuOpen: (open: boolean) => void
  setMoreDropdownOpen: (open: boolean) => void
  closeAllModals: () => void
}

export const useUIStore = create<UIState>((set) => ({
  isAIChatOpen: false,
  isSearchOpen: false,
  isMapOpen: false,
  isExplainerOpen: false,
  selectedMapWaypoint: null,
  selectedWaypoint: null,
  activeCategory: 'All',
  searchQuery: '',
  viewMode: 'map',
  filteredWaypoints: [],
  mobileMenuOpen: false,
  moreDropdownOpen: false,

  setAIChatOpen: (isAIChatOpen) => set({ isAIChatOpen }),
  setSearchOpen: (isSearchOpen) => set({ isSearchOpen }),
  setMapOpen: (isMapOpen) => set({ isMapOpen }),
  setExplainerOpen: (isExplainerOpen) => set({ isExplainerOpen }),
  setSelectedMapWaypoint: (selectedMapWaypoint) => set({ selectedMapWaypoint }),
  setSelectedWaypoint: (selectedWaypoint) => set({ selectedWaypoint }),
  setActiveCategory: (activeCategory) => set({ activeCategory }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setViewMode: (viewMode) => set({ viewMode }),
  setFilteredWaypoints: (filteredWaypoints) => set({ filteredWaypoints }),
  setMobileMenuOpen: (mobileMenuOpen) => set({ mobileMenuOpen }),
  setMoreDropdownOpen: (moreDropdownOpen) => set({ moreDropdownOpen }),
  closeAllModals: () => set({
    isAIChatOpen: false,
    isSearchOpen: false,
    isMapOpen: false,
    isExplainerOpen: false,
    mobileMenuOpen: false,
    moreDropdownOpen: false
  })
}))
```

```typescript
// src/stores/index.ts
export { useChatStore } from './chatStore'
export { useThemeStore } from './themeStore'
export { useUIStore } from './uiStore'
```

### 2.3 Custom Hooks
```typescript
// src/hooks/useSpeech.ts
import { useState, useCallback, useRef, useEffect } from 'react'

interface UseSpeechReturn {
  isListening: boolean
  isSpeaking: boolean
  startListening: (onResult: (transcript: string) => void) => void
  stopListening: () => void
  speak: (text: string, onEnd?: () => void) => void
  cancelSpeech: () => void
  supported: boolean
}

export function useSpeech(): UseSpeechReturn {
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = false
      recognitionRef.current.lang = 'en-IN'
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
      if (utteranceRef.current) {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  const startListening = useCallback((onResult: (transcript: string) => void) => {
    const recognition = recognitionRef.current
    if (!recognition) return

    recognition.onstart = () => setIsListening(true)
    recognition.onend = () => setIsListening(false)
    recognition.onerror = () => setIsListening(false)
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript
      if (transcript) onResult(transcript)
    }

    try {
      recognition.start()
    } catch {
      recognition.stop()
    }
  }, [])

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop()
  }, [])

  const speak = useCallback((text: string, onEnd?: () => void) => {
    if (!('speechSynthesis' in window)) return

    window.speechSynthesis.cancel()
    
    const cleanText = text.replace(/[*_#`[\]()•]/g, ' ').replace(/\s+/g, ' ')
    const utterance = new SpeechSynthesisUtterance(cleanText)
    utterance.rate = 1.0
    utterance.pitch = 1.0
    utterance.onend = () => {
      setIsSpeaking(false)
      onEnd?.()
    }
    utterance.onerror = () => setIsSpeaking(false)

    utteranceRef.current = utterance
    setIsSpeaking(true)
    window.speechSynthesis.speak(utterance)
  }, [])

  const cancelSpeech = useCallback(() => {
    window.speechSynthesis.cancel()
    setIsSpeaking(false)
  }, [])

  return {
    isListening,
    isSpeaking,
    startListening,
    stopListening,
    speak,
    cancelSpeech,
    supported: !!recognitionRef.current
  }
}
```

```typescript
// src/hooks/useLocalStorage.ts
import { useState, useEffect, useCallback } from 'react'

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch {
      return initialValue
    }
  })

  const setValue = useCallback((value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      window.localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error)
    }
  }, [key, storedValue])

  return [storedValue, setValue] as const
}
```

```typescript
// src/hooks/index.ts
export { useSpeech } from './useSpeech'
export { useLocalStorage } from './useLocalStorage'
```

### 2.4 Context Providers
```tsx
// src/context/Providers.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { ThemeProvider } from 'next-themes' // or custom theme provider
import { Children } from 'react'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 30, // 30 minutes
      retry: 1,
      refetchOnWindowFocus: false
    }
  }
})

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}
```

---

## Phase 3: Router Implementation

### 3.1 App Router
```tsx
// src/App.tsx
import { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Providers } from '@/context/Providers'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import Layout from '@/components/Layout'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AIChatModal from '@/components/AIChatModal'
import QuickSearchModal from '@/components/QuickSearchModal'
import CampusMapModal from '@/components/CampusMapModal'
import Topic23ExplainerModal from '@/components/Topic23ExplainerModal'
import { useChatStore, useUIStore, useThemeStore } from '@/stores'

// Lazy load pages
const Home = lazy(() => import('@/pages/Home'))
const About = lazy(() => import('@/pages/About'))
const Courses = lazy(() => import('@/pages/Courses'))
const Admissions = lazy(() => import('@/pages/Admissions'))
const FeesScholarships = lazy(() => import('@/pages/FeesScholarships'))
const CampusFacilities = lazy(() => import('@/pages/CampusFacilities'))
const HostelTransport = lazy(() => import('@/pages/HostelTransport'))
const Placements = lazy(() => import('@/pages/Placements'))
const CampusLife = lazy(() => import('@/pages/CampusLife'))
const EventsNotices = lazy(() => import('@/pages/EventsNotices'))
const Contact = lazy(() => import('@/pages/Contact'))
const CampusMateAssistant = lazy(() => import('@/pages/CampusMateAssistant'))
const AdminDashboard = lazy(() => import('@/pages/AdminDashboard'))

const pageRoutes = [
  { path: '/', component: Home },
  { path: '/about', component: About },
  { path: '/courses', component: Courses },
  { path: '/admissions', component: Admissions },
  { path: '/fees', component: FeesScholarships },
  { path: '/facilities', component: CampusFacilities },
  { path: '/hostel', component: HostelTransport },
  { path: '/placements', component: Placements },
  { path: '/campus-life', component: CampusLife },
  { path: '/events', component: EventsNotices },
  { path: '/contact', component: Contact },
  { path: '/assistant', component: CampusMateAssistant },
  { path: '/admin', component: AdminDashboard }
] as const

function AppContent() {
  const { theme } = useThemeStore()
  const { 
    isAIChatOpen, isSearchOpen, isMapOpen, isExplainerOpen,
    selectedMapWaypoint,
    closeAllModals 
  } = useUIStore()
  const { currentAIQuery, setCurrentAIQuery } = useChatStore()

  // Apply theme
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const handleAskAI = (query: string) => {
    setCurrentAIQuery(query)
    useUIStore.getState().setAIChatOpen(true)
  }

  const handleOpenMap = (waypointId?: string) => {
    if (waypointId) useUIStore.getState().setSelectedMapWaypoint(waypointId)
    useUIStore.getState().setMapOpen(true)
  }

  const handleOpenExplainer = () => useUIStore.getState().setExplainerOpen(true)
  const handleOpenSearch = () => useUIStore.getState().setSearchOpen(true)

  return (
    <>
      <Navbar
        onOpenSearch={handleOpenSearch}
        onOpenAIChat={() => useUIStore.getState().setAIChatOpen(true)}
        onOpenMap={handleOpenMap}
        onOpenExplainer={handleOpenExplainer}
      />
      
      <main className="flex-1 pb-20 sm:pb-12">
        <Suspense fallback={<PageSkeleton />}>
          <Routes>
            {pageRoutes.map(({ path, component: Component }) => (
              <Route 
                key={path} 
                path={path} 
                element={
                  <Component 
                    onAskAI={handleAskAI} 
                    onOpenMap={handleOpenMap} 
                    onOpenExplainer={handleOpenExplainer} 
                  />
                } 
              />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>

      <Footer onOpenAIChat={() => useUIStore.getState().setAIChatOpen(true)} onOpenMap={handleOpenMap} />

      {/* Floating AI Chat Trigger */}
      {!window.location.pathname.includes('/assistant') && (
        <AIFloatingTrigger onClick={() => useUIStore.getState().setAIChatOpen(true)} />
      )}

      {/* Modals */}
      <AIChatModal
        isOpen={isAIChatOpen && !window.location.pathname.includes('/assistant')}
        onClose={closeAllModals}
        initialQuery={currentAIQuery}
        onOpenMap={handleOpenMap}
      />
      <QuickSearchModal
        isOpen={isSearchOpen}
        onClose={closeAllModals}
        onSelectQuestion={handleAskAI}
      />
      <CampusMapModal
        isOpen={isMapOpen}
        onClose={closeAllModals}
        onAskAI={handleAskAI}
        initialWaypointId={selectedMapWaypoint}
      />
      <Topic23ExplainerModal
        isOpen={isExplainerOpen}
        onClose={closeAllModals}
        onRunDemoQuery={handleAskAI}
      />
    </>
  )
}

function PageSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6 animate-pulse">
      <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-3/4" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1,2,3,4].map(i => (
          <div key={i} className="h-32 bg-slate-200 dark:bg-slate-700 rounded-xl" />
        ))}
      </div>
    </div>
  )
}

function AIFloatingTrigger({ onClick }: { onClick: () => void }) {
  return (
    <aside className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      <button onClick={onClick} className="...">
        {/* Same as current floating button */}
      </button>
    </aside>
  )
}

export default function App() {
  return (
    <Providers>
      <ErrorBoundary fallback={<ErrorFallback />}>
        <BrowserRouter>
          <div className="min-h-screen w-full max-w-full overflow-x-hidden flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans antialiased selection:bg-blue-600 selection:text-white transition-colors duration-200">
            <AppContent />
          </div>
        </BrowserRouter>
      </ErrorBoundary>
    </Providers>
  )
}

function ErrorFallback({ error, resetErrorBoundary }: any) {
  return (
    <div className="flex items-center justify-center min-h-[400px] p-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-4">Something went wrong</h2>
        <p className="text-slate-600 dark:text-slate-400 mb-6">{error?.message}</p>
        <button onClick={resetErrorBoundary} className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-500">
          Try Again
        </button>
      </div>
    </div>
  )
}
```

---

## Phase 4: AI Engine Enhancement

### 4.1 Improved Retrieval Engine
```typescript
// src/services/aiRetrievalEngine.ts
import { universityDatabase, categories, universityMetadata } from '@/data/universityDatabase'
import type { RetrievalOptions, RetrievalResult, KnowledgeEntry } from '@/types'

// Comprehensive domain-specific synonym dictionary
const SYNONYMS: Record<string, string[]> = {
  // ... (enhanced from current implementation)
  // Add more synonyms, include fuzzy matching variants
}

// Stopwords
const STOPWORDS = new Set([...]) // Enhanced stopwords

// Levenshtein distance with caching
const levenshteinCache = new Map<string, number>()

function levenshteinDistance(s1: string, s2: string): number {
  const cacheKey = `${s1}|${s2}`
  if (levenshteinCache.has(cacheKey)) return levenshteinCache.get(cacheKey)!
  
  // ... existing implementation
  
  levenshteinCache.set(cacheKey, result)
  return result
}

function isFuzzyMatch(t1: string, t2: string): boolean {
  if (t1 === t2) return true
  if (t1.length < 4 || t2.length < 4) return false
  if (Math.abs(t1.length - t2.length) > 2) return false
  return levenshteinDistance(t1, t2) <= 1
}

// Enhanced tokenization with better normalization
export function tokenize(text: string): string[] {
  if (!text) return []
  
  const normalized = text
    .toLowerCase()
    // Handle common abbreviations and typos
    .replace(/\b(b\.?tech|btech)\b/g, 'btech')
    .replace(/\b(m\.?tech|mtech)\b/g, 'mtech')
    .replace(/\b(c\.?s\.?e|cse)\b/g, 'cse')
    .replace(/\b(b\.?des|bdes)\b/g, 'bdes')
    .replace(/\b(fess|feee)\b/g, 'fees')
    .replace(/\b(fe)\b/g, 'fee')
    .replace(/\b(hostle|hostell)\b/g, 'hostel')
    .replace(/\b(admision|addmission|admisison)\b/g, 'admission')
    .replace(/\b(placment|palcements|placments|placemnt)\b/g, 'placement')
    .replace(/\b(curse|cources|source)\b/g, 'course')
    .replace(/\b(whic|wich)\b/g, 'which')
    .replace(/\b(intrested|intrest)\b/g, 'interest')
    .replace(/\b(loaction|loactions|locationn)\b/g, 'location')
    .replace(/\b(cafetria|cafteria|cafteriaa|cafeteriya)\b/g, 'cafeteria')
    .replace(/\b(canteenn)\b/g, 'canteen')
    .replace(/\b(directon|directons|diretion|diretions)\b/g, 'direction')
    .replace(/\b(navagation)\b/g, 'navigation')
    .replace(/\b(robotix|robotic)\b/g, 'robotics')
    .replace(/\b(mechatronic)\b/g, 'mechatronics')
    .replace(/\b(visiter)\b/g, 'visitor')
    .replace(/\b(cor)\b/g, 'for')
    .replace(/\b(cask)\b/g, 'ask')
    .replace(/\b(dev-ops|dev\s+ops|dev\s+op)\b/g, 'devops')
    .replace(/\b(specialisation|specialisations|specilization|specilizations)\b/g, 'specialization')
    .replace(/\b(scolorship)\b/g, 'scholarship')
    .replace(/\b(presidancy|presidenci|presidencyy)\b/g, 'presidency')
    .replace(/\b(univercity|unversity|univ)\b/g, 'university')
    .replace(/\b(clg|colg)\b/g, 'college')
    .replace(/\b(subjcet|subjets)\b/g, 'subject')
    .replace(/\b(exam|exm|exmination)\b/g, 'examination')
    .replace(/\b(academcs|acedemics)\b/g, 'academics')
    .replace(/\b(transportaion|trnsport)\b/g, 'transport')
    .replace(/\b(eligiblity|eligibilty|elgibility)\b/g, 'eligibility')
    .replace(/\b(pckg|pakage)\b/g, 'package')
    .replace(/\b(salry)\b/g, 'salary')
    .replace(/\b(cantin)\b/g, 'canteen')
    .replace(/\b(fee\s+structure)\b/g, 'fees')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length > 0)

  const filtered = normalized.filter(t => t.length > 1 && !STOPWORDS.has(t))
  return filtered.length > 0 ? filtered : normalized.filter(t => t.length > 1)
}

// Enhanced scoring with TF-IDF-like weighting
function calculateTFIDFScore(queryTokens: string[], entry: KnowledgeEntry): number {
  let score = 0
  const normalizedQuestion = entry.question.toLowerCase().replace(/[^a-z0-9]/g, '')
  const normalizedQuery = queryTokens.join(' ').toLowerCase()
  
  // Exact match bonus
  if (normalizedQuestion === normalizedQuery) score += 150
  else if (normalizedQuery.length >= 4 && normalizedQuestion.includes(normalizedQuery)) score += 80
  
  const questionTokens = new Set(tokenize(entry.question))
  const keywordTokens = new Set(entry.keywords.flatMap(k => tokenize(k)))
  
  // Direct token matching with weights
  for (const token of queryTokens) {
    if (questionTokens.has(token)) score += 12
    else {
      for (const qt of questionTokens) {
        if (isFuzzyMatch(token, qt)) { score += 7; break }
      }
    }
    
    if (keywordTokens.has(token)) score += 6
    else {
      for (const kt of keywordTokens) {
        if (isFuzzyMatch(token, kt)) { score += 3; break }
      }
    }
  }
  
  // Category bonus
  const categoryTokens = tokenize(entry.category)
  for (const token of queryTokens) {
    if (categoryTokens.includes(token)) score += 5
  }
  
  // Length normalization
  const lengthPenalty = Math.max(1, entry.question.split(' ').length / 15)
  return score / lengthPenalty
}

// Context-aware entity resolution
function resolveEntities(queryTokens: string[], contextTokens: string[]): string[] {
  const followUpIndicators = ['its', 'it', 'this', 'that', 'them', 'their', 'there']
  const isFollowUp = queryTokens.some(t => followUpIndicators.includes(t)) || 
                     queryTokens.length <= 3 && queryTokens.some(t => 
                       ['fees', 'fee', 'placement', 'placements', 'eligibility', 'apply', 'admission', 'hostel', 'location'].includes(t)
                     )
  
  if (isFollowUp && contextTokens.length > 0) {
    return [...new Set([...queryTokens, ...contextTokens])]
  }
  return queryTokens
}

export function retrieveAnswer(userQuery: string, options: RetrievalOptions = {}): RetrievalResult {
  const query = (userQuery || '').trim()
  
  if (!query) {
    return {
      status: 'empty',
      answer: "Please ask a question about Presidency University admissions, courses, fees, hostels, placements, or campus life.",
      confidence: 0,
      category: 'General',
      matchedEntry: null,
      relatedQuestions: getPopularSuggestedQuestions().slice(0, 4)
    }
  }

  // Quick intent checks (same as before but cleaner)
  const queryClean = query.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim()
  
  // Greeting, identity, overview, gratitude, ack, farewell, help checks
  // ... (refactored from current implementation)
  
  // Tokenize and score
  let queryTokens = tokenize(query)
  const contextTokens = options.lastTopic ? tokenize(options.lastTopic) : []
  
  queryTokens = resolveEntities(queryTokens, contextTokens)
  const expandedTokens = expandTokensWithSynonyms(queryTokens)
  
  // Score all entries
  const scoredEntries = universityDatabase
    .map(entry => ({ entry, score: calculateTFIDFScore(expandedTokens, entry) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
  
  const bestEntry = scoredEntries[0]?.entry
  const highestScore = scoredEntries[0]?.score || 0
  const confidence = Math.min(1, Math.max(0, highestScore / 30))
  
  if (!bestEntry || highestScore < 4) {
    return createFallbackResponse(query, confidence, scoredEntries[0]?.entry || null)
  }
  
  return createSuccessResponse(bestEntry, confidence, scoredEntries, contextTokens)
}

function expandTokensWithSynonyms(tokens: string[]): string[] {
  const expanded = new Set(tokens)
  for (const token of tokens) {
    if (SYNONYMS[token]) {
      for (const syn of SYNONYMS[token]) {
        for (const subToken of syn.split(' ')) {
          if (!STOPWORDS.has(subToken) && subToken.length > 1) {
            expanded.add(subToken)
          }
        }
      }
    }
  }
  return Array.from(expanded)
}

function createSuccessResponse(
  entry: KnowledgeEntry, 
  confidence: number, 
  scoredEntries: { entry: KnowledgeEntry; score: number }[],
  contextTokens: string[]
): RetrievalResult {
  // ... determine waypoint, related questions, etc.
  // Returns formatted response
}

function createFallbackResponse(query: string, confidence: number, matchedEntry: KnowledgeEntry | null): RetrievalResult {
  // ... fallback response
}

// Export helper functions
export function getPopularSuggestedQuestions(): string[] {
  return [
    "What is the eligibility for B.Tech CSE?",
    "What are the fees for engineering programs?",
    "Are scholarships available for 90%+ students?",
    "What hostel facilities and fees are offered?",
    "Does the university provide bus transportation?",
    "What was the highest placement package?",
    "Where is the campus located in Bengaluru?",
    "How can I apply online for admission?"
  ]
}

export function getFAQsByCategory(categoryName: string): KnowledgeEntry[] {
  if (!categoryName || categoryName === 'All') return universityDatabase
  return universityDatabase.filter(item => 
    item.category.toLowerCase() === categoryName.toLowerCase()
  )
}

export function searchKnowledgeBase(keyword: string, limit = 8): KnowledgeEntry[] {
  if (!keyword || !keyword.trim()) return []
  const tokens = tokenize(keyword)
  
  return universityDatabase
    .map(entry => {
      const text = `${entry.question} ${entry.answer} ${entry.category} ${entry.keywords.join(' ')}`.toLowerCase()
      const matches = tokens.filter(t => text.includes(t)).length
      return { entry, matches }
    })
    .filter(r => r.matches > 0)
    .sort((a, b) => b.matches - a.matches)
    .slice(0, limit)
    .map(r => r.entry)
}
```

---

## Phase 5: Component Modernization

### 5.1 Error Boundary
```tsx
// src/components/ErrorBoundary.tsx
import { Component, ErrorInfo, ReactNode } from 'react'

interface Props {
  children: ReactNode
  fallback?: React.ComponentType<{ error: Error; resetErrorBoundary: () => void }>
}

interface State {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo)
    // Could send to error tracking service
  }

  resetErrorBoundary = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return <this.props.fallback error={this.state.error!} resetErrorBoundary={this.resetErrorBoundary} />
      }
      return (
        <div className="flex items-center justify-center min-h-[400px] p-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-4">Something went wrong</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-6">{this.state.error?.message}</p>
            <button onClick={this.resetErrorBoundary} className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-500">
              Try Again
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
```

### 5.2 Modern Chat Component
```tsx
// src/components/AIChatModal.tsx
import { useState, useEffect, useRef, useCallback } from 'react'
import { 
  Sparkles, Send, X, Maximize2, Minimize2, Trash2, Copy, 
  Volume2, VolumeX, ExternalLink, ArrowRight, ArrowLeft,
  ShieldCheck, RefreshCw, HelpCircle, MessageSquare,
  Mic, MicOff, ThumbsUp, ThumbsDown, Download, User, Bot,
  Compass, Navigation
} from 'lucide-react'
import { retrieveAnswer, getPopularSuggestedQuestions } from '@/services/aiRetrievalEngine'
import { categories, universityMetadata } from '@/data/universityDatabase'
import FormattedAIResponse from './FormattedAIResponse'
import { useChatStore, useUIStore } from '@/stores'
import { useSpeech } from '@/hooks/useSpeech'

interface AIChatModalProps {
  isOpen: boolean
  onClose: () => void
  fullPageMode?: boolean
  initialQuery?: string
  onOpenMap?: (waypointId?: string) => void
}

export default function AIChatModal({ 
  isOpen, 
  onClose, 
  fullPageMode = false, 
  initialQuery = '',
  onOpenMap
}: AIChatModalProps) {
  const {
    messages,
    isTyping,
    inputValue,
    currentAIQuery,
    lastTopicContext,
    feedbackGiven,
    selectedCategory,
    copiedId,
    speakingId,
    addMessage,
    setMessages,
    setIsTyping,
    setInputValue,
    setCurrentAIQuery,
    setLastTopicContext,
    setFeedback,
    setCopiedId,
    setSpeakingId,
    setSelectedCategory,
    clearChat,
    exportChat
  } = useChatStore()

  const { setAIChatOpen } = useUIStore()
  const { isListening, isSpeaking, startListening, stopListening, speak, cancelSpeech, supported } = useSpeech()
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const [isExpanded, setIsExpanded] = useState(false)

  // Scroll to bottom
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  useEffect(() => {
    if (isOpen || fullPageMode) {
      scrollToBottom()
      setTimeout(() => inputRef.current?.focus(), 150)
    }
  }, [messages, isOpen, isTyping, fullPageMode, scrollToBottom])

  // Handle initial query
  useEffect(() => {
    if (initialQuery && initialQuery.trim()) {
      handleSend(initialQuery)
    }
  }, [initialQuery])

  // Voice input
  const handleToggleVoiceInput = () => {
    if (!supported) {
      alert("Voice speech recognition is not supported in this browser. Please use Google Chrome or Microsoft Edge.")
      return
    }
    if (isListening) {
      stopListening()
    } else {
      startListening((transcript) => {
        setInputValue(transcript)
        handleSend(transcript)
      })
    }
  }

  // Text-to-speech
  const handleToggleSpeech = (msgId: number, text: string) => {
    if (speakingId === msgId) {
      cancelSpeech()
      setSpeakingId(null)
      return
    }
    cancelSpeech()
    speak(text, () => setSpeakingId(null))
    setSpeakingId(msgId)
  }

  // Copy to clipboard
  const handleCopy = async (id: number, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  // Feedback
  const handleFeedback = (msgId: number, isPositive: boolean) => {
    setFeedback(msgId, isPositive ? 'up' : 'down')
  }

  // Export chat
  const handleExportChat = () => {
    const transcript = exportChat()
    const blob = new Blob([
      `Presidency University Bengaluru - College FAQ Chatbot Transcript\nGenerated: ${new Date().toLocaleString()}\n\n${transcript}`
    ], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `College-FAQ-Chatbot-Transcript-${new Date().toISOString().slice(0, 10)}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  // Send message
  const handleSend = useCallback((queryToSend?: string) => {
    const query = (queryToSend || inputValue).trim()
    if (!query || isTyping) return

    // Add user message
    addMessage({
      sender: 'user',
      text: query
    })
    setInputValue('')
    setIsTyping(true)

    // Simulated typing latency
    setTimeout(() => {
      try {
        const response = retrieveAnswer(query, {
          lastTopic: lastTopicContext,
          preferredCategory: selectedCategory !== 'All' ? selectedCategory : null
        })

        // Update context
        if (response.category) {
          setLastTopicContext(`${response.category} ${(response.matchedEntry?.keywords || []).slice(0, 3).join(' ')}`)
        }

        addMessage({
          sender: 'assistant',
          text: response.answer,
          category: response.category,
          confidence: response.confidence,
          status: response.status,
          sourceUrl: response.sourceUrl,
          sourceTitle: response.sourceTitle,
          lastVerifiedDate: response.lastVerifiedDate,
          relatedQuestions: response.relatedQuestions,
          waypointId: response.waypointId,
          isCampusLocation: response.isCampusLocation
        })
      } catch (err) {
        console.error("Retrieval error:", err)
        addMessage({
          sender: 'assistant',
          text: "I'm sorry, an unexpected error occurred. Please try again or contact the helpdesk at +91 90220 92222.",
          category: 'Helpdesk',
          confidence: 0,
          status: 'error',
          sourceUrl: universityMetadata.officialLinks.mainWebsite
        })
      }
      setIsTyping(false)
    }, 380)
  }, [inputValue, isTyping, lastTopicContext, selectedCategory, addMessage, setInputValue, setIsTyping, setLastTopicContext])

  if (!isOpen && !fullPageMode) return null

  // ... rest of component rendering (same structure but using store state)
  // This would be the full component with all the JSX from the current version
  // but using the Zustand store instead of local useState
}
```

### 5.3 Layout Component
```tsx
// src/components/Layout.tsx
import { Outlet } from 'react-router-dom'
import { Suspense } from 'react'

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-40">
        <Suspense fallback={<NavbarSkeleton />}>
          <Navbar />
        </Suspense>
      </header>
      
      <main className="flex-1">
        <Suspense fallback={<PageSkeleton />}>
          <Outlet />
        </Suspense>
      </main>
      
      <footer className="shrink-0">
        <Suspense fallback={<FooterSkeleton />}>
          <Footer />
        </Suspense>
      </footer>
    </div>
  )
}

function NavbarSkeleton() {
  return <div className="h-16 bg-slate-200 dark:bg-slate-800 animate-pulse" />
}

function PageSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6 animate-pulse">
      <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-3/4" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1,2,3,4].map(i => (
          <div key={i} className="h-32 bg-slate-200 dark:bg-slate-700 rounded-xl" />
        ))}
      </div>
    </div>
  )
}

function FooterSkeleton() {
  return <div className="h-40 bg-slate-200 dark:bg-slate-800 animate-pulse" />
}
```

---

## Phase 6: Testing Setup

### 6.1 Vitest Config
```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: ['node_modules/', 'src/test/', '**/*.d.ts', '**/*.config.*']
    }
  }
})
```

### 6.2 Test Setup
```typescript
// src/test/setup.ts
import '@testing-library/jest-dom'
import { vi } from 'vitest'

// Mock Speech APIs
global.SpeechRecognition = class SpeechRecognition {
  continuous = false
  interimResults = false
  lang = 'en-IN'
  onstart: (() => void) | null = null
  onend: (() => void) | null = null
  onerror: (() => void) | null = null
  onresult: ((event: any) => void) | null = null
  start = vi.fn()
  stop = vi.fn()
} as any

global.webkitSpeechRecognition = global.SpeechRecognition

global.speechSynthesis = {
  speak: vi.fn(),
  cancel: vi.fn(),
  getVoices: () => []
} as any

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn()
}
global.localStorage = localStorageMock as any

// Mock clipboard
Object.assign(navigator, {
  clipboard: {
    writeText: vi.fn().mockResolvedValue(undefined)
  }
})
```

### 6.3 Sample Tests
```typescript
// src/services/aiRetrievalEngine.test.ts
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
    expect(tokens).toContain('presidency')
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

  it('should handle fee query', () => {
    const result = retrieveAnswer('What is the fee for B.Tech CSE DevOps?')
    expect(result.status).toBe('success')
    expect(result.category).toBe('Fee structure')
    expect(result.confidence).toBeGreaterThan(0.5)
  })

  it('should handle fallback for unknown query', () => {
    const result = retrieveAnswer('Who won FIFA World Cup 2022?')
    expect(result.status).toBe('fallback')
    expect(result.answer).toContain('could not locate')
  })

  it('should handle contextual follow-up', () => {
    const result = retrieveAnswer('what about its placements?', { lastTopic: 'B.Tech CSE DevOps fees' })
    expect(result.status).toBe('success')
    expect(result.answer).toContain('placement')
  })
})
```

```typescript
// src/components/AIChatModal.test.tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { vi } from 'vitest'
import AIChatModal from './AIChatModal'
import { useChatStore } from '@/stores/chatStore'

vi.mock('@/stores/chatStore', () => ({
  useChatStore: vi.fn(() => ({
    messages: [],
    isTyping: false,
    inputValue: '',
    addMessage: vi.fn(),
    setInputValue: vi.fn(),
    setIsTyping: vi.fn()
  }))
}))

describe('AIChatModal', () => {
  it('renders when open', () => {
    render(<AIChatModal isOpen={true} onClose={vi.fn()} />)
    expect(screen.getByText('Presidency Assistant')).toBeInTheDocument()
  })

  it('does not render when closed', () => {
    render(<AIChatModal isOpen={false} onClose={vi.fn()} />)
    expect(screen.queryByText('Presidency Assistant')).not.toBeInTheDocument()
  })

  it('handles send message', async () => {
    render(<AIChatModal isOpen={true} onClose={vi.fn()} />)
    const input = screen.getByPlaceholderText(/ask about/i)
    fireEvent.change(input, { target: { value: 'What is the fee for B.Tech CSE?' } })
    fireEvent.click(screen.getByRole('button', { name: /send/i }))
    // Assert message was added
  })
})
```

---

## Phase 7: Deployment & CI/CD

### 7.1 GitHub Actions Workflow
```yaml
# .github/workflows/ci.yml
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  lint-and-type-check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run lint
      - run: npm run type-check

  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run test:coverage

  build:
    needs: [lint-and-type-check, test]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-artifact@v4
        with:
          name: dist
          path: dist/

  deploy-preview:
    needs: build
    if: github.event_name == 'pull_request'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/download-artifact@v4
        with:
          name: dist
          path: dist/
      - uses: cloudflare/pages-action@v1
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          projectName: campusmate-presidency
          directory: dist
          branch: preview-${{ github.event.pull_request.number }}

  deploy-production:
    needs: build
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/download-artifact@v4
        with:
          name: dist
          path: dist/
      - uses: cloudflare/pages-action@v1
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          projectName: campusmate-presidency
          directory: dist
          branch: main
```

### 7.2 Environment Configuration
```bash
# .env.example
VITE_API_URL=https://api.presidencyuniversity.in
VITE_ANALYTICS_ID=GA-XXXXXXXXX
VITE_SENTRY_DSN=https://xxx@sentry.io/xxx
```

---

## Phase 8: Performance Monitoring

### 8.1 Web Vitals Integration
```typescript
// src/utils/webVitals.ts
import { onCLS, onFID, onLCP, onTTFB, onINP } from 'web-vitals'

export function initWebVitals() {
  onCLS(console.log)
  onFID(console.log)
  onLCP(console.log)
  onTTFB(console.log)
  onINP(console.log)
}
```

### 8.2 Sentry Error Tracking
```typescript
// src/utils/sentry.ts
import * as Sentry from '@sentry/react'

export function initSentry() {
  if (import.meta.env.PROD) {
    Sentry.init({
      dsn: import.meta.env.VITE_SENTRY_DSN,
      environment: import.meta.env.MODE,
      tracesSampleRate: 0.1,
      replaysOnErrorSampleRate: 1.0,
      integrations: [
        Sentry.browserTracingIntegration(),
        Sentry.replayIntegration()
      ]
    })
  }
}
```

---

## Migration Checklist

### Code Migration
- [ ] Convert all `.jsx` to `.tsx`
- [ ] Add TypeScript types for all components
- [ ] Replace prop drilling with Zustand stores
- [ ] Implement React Router v7
- [ ] Add error boundaries
- [ ] Implement code splitting with lazy loading
- [ ] Add TanStack Query for server state
- [ ] Migrate AI engine to TypeScript
- [ ] Add comprehensive test suite
- [ ] Update build configuration

### Documentation
- [ ] Component documentation (Storybook)
- [ ] API documentation
- [ ] README with setup instructions
- [ ] Architecture decision records (ADRs)
- [ ] Migration guide for team

### Performance
- [ ] Bundle analysis
- [ ] Image optimization (WebP/AVIF)
- [ ] Implement PWA with Workbox
- [ ] Add web vitals monitoring
- [ ] Configure caching headers

### Accessibility
- [ ] ARIA labels on all interactive elements
- [ ] Keyboard navigation
- [ ] Focus management
- [ ] Color contrast verification
- [ ] Screen reader testing

### Security
- [ ] CSP headers
- [ ] XSS prevention
- [ ] Dependency audit
- [ ] Secure headers

---

## Estimated Effort

| Task | Hours | Priority |
|------|-------|----------|
| TypeScript setup & config | 8 | Critical |
| Zustand store migration | 16 | Critical |
| React Router implementation | 12 | Critical |
| Component TypeScript migration | 24 | Critical |
| AI engine TypeScript migration | 16 | Critical |
| Testing infrastructure | 8 | High |
| Unit/integration tests | 24 | High |
| E2E tests | 16 | High |
| Performance optimization | 16 | High |
| Accessibility audit | 8 | Medium |
| PWA implementation | 8 | Medium |
| Documentation | 12 | Medium |
| CI/CD pipeline | 8 | Medium |
| **Total** | **184 hours** | |

**Estimated timeline: 4-6 weeks with 1-2 developers**

---

## Next Steps

1. **Start with Phase 1**: TypeScript setup, ESLint/Prettier, basic config
2. **Phase 2**: State management migration (Zustand stores)
3. **Phase 3**: Router implementation with code splitting
4. **Phase 4**: Component-by-component TypeScript migration
5. **Phase 5**: Testing infrastructure + comprehensive tests
6. **Phase 6**: Performance, accessibility, PWA
7. **Phase 7**: Documentation, CI/CD, deployment

Each phase should be completed and tested before moving to the next to ensure stability.