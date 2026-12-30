# College FAQ Chatbot - Project Analysis & Modernization Plan

## Executive Summary

This is a **React + Vite** based FAQ chatbot for Presidency University Bengaluru. The project implements a sophisticated knowledge-based chatbot with intent recognition, typo tolerance, campus navigation, and multiple UI features.

## Current Stack & Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    React 19 + Vite 8                         │
├─────────────────────────────────────────────────────────────────┤
│  Frontend: React 19.3.1, TailwindCSS 4.3.3, lucide-react     │
├─────────────────────────────────────────────────────────────────┤
│  Build: Vite + Cloudflare Pages plugin                      │
├─────────────────────────────────────────────────────────────────┤
│  Data: 265 entries in universityDatabase.js (static JSON)   │
├─────────────────────────────────────────────────────────────────┤
│  AI Engine: aiRetrievalEngine.js (TF-IDF + keyword matching) │
└─────────────────────────────────────────────────────────────────┘
```

## Current Project Structure

```
src/
├── components/
│   ├── AIChatModal.jsx           # Main chat interface
│   ├── CampusMapModal.jsx        # Interactive campus map
│   ├── Footer.jsx                 # University footer
│   ├── Navbar.jsx                 # Navigation header
│   ├── QuickSearchModal.jsx       # Ctrl+K search
│   ├── Topic23ExplainerModal.jsx  # Demo suite
│   ├── FormattedAIResponse.jsx    # Markdown parser
│   └── PresidencyLogo.jsx         # Logo component
├── data/
│   └── universityDatabase.js      # 265 FAQ entries
├── pages/
│   ├── Home.jsx                   # Landing page
│   ├── About.jsx
│   ├── Courses.jsx
│   ├── Admissions.jsx
│   ├── FeesScholarships.jsx
│   ├── CampusFacilities.jsx
│   ├── HostelTransport.jsx
│   ├── Placements.jsx
│   ├── CampusLife.jsx
│   ├── EventsNotices.jsx
│   ├── Contact.jsx
│   ├── CampusMateAssistant.jsx
│   └── AdminDashboard.jsx
├── services/
│   └── aiRetrievalEngine.js       # Core AI retrieval logic
├── App.jsx                        # Main app container
├── main.jsx                       # Entry point
├── vite.config.js                 # Vite configuration
└── index.css                      # Global styles
```

## Identified Issues

### 1. Technical Debt

| Issue | Severity | Description |
|-------|----------|-------------|
| No routing | Medium | Uses hash-based navigation instead of React Router |
| Large monolithic files | High | `universityDatabase.js` has 4291 lines |
| No TypeScript | Medium | Uses plain JavaScript despite React 19 |
| No lazy loading | High | All components loaded upfront |
| Inline styles in JSX | Low | Mix of Tailwind and inline styles |

### 2. Performance Issues

| Issue | Severity | Impact |
|-------|----------|--------|
| 265 entries fetched at load | High | Large initial bundle |
| No code splitting | Medium | Poor initial load time |
| No image optimization | Medium | Large campus images (790KB+) |
| No caching strategy | Low | Re-fetches on every load |

### 3. Code Quality Issues

| Issue | Severity | Description |
|-------|----------|-------------|
| Magic numbers | High | Hardcoded coordinates, scores |
| No error boundaries | High | App crashes on component error |
| No TypeScript types | Medium | Type safety missing |
| Duplicate code | Medium | Similar rendering patterns |
| Limited testing | High | No unit/integration tests |

### 4. UX/UX Issues

| Issue | Severity | Description |
|-------|----------|-------------|
| No loading states | Medium | Chat shows loading but not explicit |
| No breadcrumbs | Medium | Navigation context unclear |
| Limited keyboard nav | Medium | Accessibility could be better |
| No offline support | Medium | PWA features missing |

### 5. Missing Features

| Feature | Priority | Description |
|---------|----------|-------------|
| Admin panel | High | CRUD for knowledge base |
| Analytics dashboard | High | Chat usage, FAQ stats |
| Export chat history | Medium | User feature |
| Multi-language support | Medium | i18n for wider reach |
| API versioning | Low | For external integrations |

## Proposed Modernization Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    MODERN ARCHITECTURE                         │
├─────────────────────────────────────────────────────────────────┤
│  ✓ React 19 with TypeScript                                    │
│  ✓ React Router 7 for routing                                  │
│  ✓ TanStack Query for data fetching                            │
│  ✓ Zustand for state management                                │
│  ✓ Vite with code splitting                                    │
│  ✓ TailwindCSS 4.3 with proper design tokens                  │
│  ✓ Automated testing (Vitest + React Testing Library)         │
│  ✓ PWA with Workbox                                           │
│  ✓ ESLint + Prettier config                                   │
│  ✓ Error boundaries & Suspense                                 │
├─────────────────────────────────────────────────────────────────┤
│  Data Layer:                                                   │
│  - MongoDB/PostgreSQL (vector DB for semantic search)         │
│  - Redis caching                                              │
│  - Migration tooling                                          │
└─────────────────────────────────────────────────────────────────┘
```

## Recommended Implementation Plan

### Phase 1: Foundation (Week 1-2)

1. **Setup TypeScript & Modern Tooling**
   - Convert to React 19 + TypeScript
   - Add ESLint + Prettier config
   - Setup React Router 7
   - Configure Vitest + Testing Library

2. **Modern State Management**
   - Replace prop drilling with Zustand
   - Centralized theme provider
   - Global error boundaries

3. **Routing & Navigation**
   - Implement proper routing with React Router
   - Implement protected routes (admin, user)
   - Implement code split routes

### Phase 2: Core Features (Week 3-4)

1. **AI Engine Modernization**
   - Integrate vector search (if using LLM)
   - Add intent classification layer
   - Improve typo tolerance with better fuzzy matching
   - Add context window management

2. **Data Management**
   - Split universityDatabase.js into modules
   - Implement data v2.0 schema
   - Implement data pagination/virtualization

3. **Performance Optimization**
   - Implement React Query for caching
   - Add lazy loading
   - Add image optimization (WebP, lazy)

### Phase 3: UX & Accessibility (Week 5)

1. **Enhanced UX**
   - Loading states & skeletons
   - Better keyboard navigation
   - Toast notifications
   - Smooth transitions

2. **Accessibility (WCAG 2.1 AA)**
   - ARIA labels throughout
   - Focus management
   - Screen reader testing
   - Color contrast checks

### Phase 4: Testing & Polish (Week 6)

1. **Test Suite**
   - Unit tests for AI engine
   - Component tests
   - E2E tests (Playwright)
   - Performance regression tests

2. **Documentation**
   - Component documentation
   - API docs for public endpoints
   - README with setup guide

### Phase 6: Deployment & CI/CD (Week 6-7)

1. **CI/CD Pipeline**
   - GitHub Actions workflow
   - Code quality checks
   - Automated testing
   - Deployment to preview/production

2. **Environment Configuration**
   - Environment variables
   - Sentry error tracking
   - Monitoring setup

## Key Code Improvements Needed

### Current Anti-Patterns (to fix):

```javascript
// ❌ BAD: Monolithic switch statement
const renderPage = () => {
  switch (activePage) {
    case 'home': return <Home />;
    case 'courses': return <Courses />;
    // ... many more cases
  }
};

// ✅ BETTER: Use proper routing
// Router handles navigation, no switch needed
// Each route renders its own component
```

### State Management:

```javascript
// ❌ CURRENT: Prop drilling & localStorage
const [theme, setTheme] = useState(() => {
  const saved = localStorage.getItem('theme');
  return saved || 'light';
});

// ✅ TO IMPLEMENT: Zustand store
const useThemeStore = defineStore('theme', {
  theme: 'light',
  actions: {
    toggleTheme() {
      this.theme = this.theme === 'dark' ? 'light' : 'dark';
      this.save();
    }
  }
});
```

### State Management:

```javascript
// ❌ CURRENT: Prop drilling & localStorage
const [theme, setTheme] = useState(() => {
  const saved = localStorage.getItem('theme');
  return saved || 'light';
});

// ✅ TO IMPLEMENT: Zustand store
const useThemeStore = defineStore('theme', {
  theme: 'light',
  actions: {
    toggleTheme() {
      this.theme = this.theme === 'dark' ? 'light' : 'dark';
      this.save();
    }
  }
});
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

// AI Retrieval Types
export interface RetrievalOptions, RetrievalResult, KnowledgeEntry {
  // ... (same as before)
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

### 2.4 State Management with Zustand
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
        ])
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
      }
      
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
  // Comprehensive synonym dictionary with better coverage
  fee: ['fees', 'fess', 'feee', 'tuition', 'cost', 'charge', 'charges', 'price', 'pricing', 'expense', 'expenses', 'payment', 'installment', 'package', 'structure'],
  fees: ['fee', 'fess', 'feee', 'tuition', 'cost', 'charges', 'price', 'pricing', 'expense', 'expenses', 'payment', 'package', 'structure'],
  fess: ['fee', 'fees', 'feee', 'tuition', 'cost', 'fee structure'],
  tuition: ['fee', 'fees', 'cost'],
  cost: ['fee', 'fees', 'charges', 'tuition'],
  scholarship: ['scholarships', 'waiver', 'concession', 'discount', 'financial aid', 'merit award', 'stipend'],
  scholarships: ['scholarship', 'waiver', 'waivers', 'concessions', 'discounts', 'financial aid'],
  
  // Accommodation & Living
  hostel: ['hostels', 'accommodation', 'dorm', 'dormitory', 'residence', 'housing', 'stay', 'room', 'rooms', 'living', 'mess', 'boarding'],
  hostels: ['hostel', 'accommodation', 'dorm', 'residence', 'housing', 'rooms', 'stay', 'mess'],
  
  // Food, Dining & Cafeteria
  cafeteria: ['canteen', 'food court', 'cafe', 'mess', 'dining', 'ccd', 'snacks', 'food', 'restaurant', 'coffee day', 'nescafe'],
  canteen: ['cafeteria', 'food court', 'mess', 'dining', 'snacks', 'food'],
  food: ['mess', 'dining', 'canteen', 'cafeteria', 'meal', 'meals', 'lunch', 'breakfast', 'dinner', 'snacks', 'ccd', 'food court'],
  mess: ['food', 'dining', 'hostel mess', 'meals', 'cafeteria', 'canteen'],
  
  // Robotics & Mechatronics
  robotics: ['robot', 'robots', 'mechatronics', 'automation', 'embedded', 'autonomous', 'drone', 'ai robotics', 'btech mechatronics'],
  mechatronics: ['robotics', 'automation', 'mechanical robotics', 'sensors', 'actuators', 'btech mechatronics'],
  robot: ['robotics', 'mechatronics', 'automation'],
  
  // Programs & Degrees
  course: ['courses', 'program', 'programs', 'degree', 'degrees', 'branch', 'branches', 'specialization', 'specializations', 'curriculum', 'study'],
  courses: ['course', 'program', 'programs', 'degrees', 'branches', 'specializations', 'study'],
  engineering: ['btech', 'b.tech', 'be', 'b.e', 'tech', 'engineer'],
  btech: ['engineering', 'b.tech', 'be', 'b.e', 'tech', 'bachelor of technology'],
  cse: ['computer science', 'computer science and engineering', 'cs', 'software', 'programming', 'computing', 'it', 'cse core', 'cse devops', 'devops'],
  devops: ['dev-ops', 'dev ops', 'cloud devops', 'cloud and devops', 'ci cd', 'infrastructure as code', 'kubernetes', 'docker', 'cse devops'],
  core: ['cse core', 'core cse', 'computer science core', 'general cse', 'core branch'],
  mba: ['management', 'business administration', 'master of business administration', 'pgdm', 'business school'],
  bba: ['bachelor of business administration', 'business management', 'undergraduate management'],
  law: ['llb', 'll.b', 'ba llb', 'bba llb', 'bcom llb', 'llm', 'advocate', 'legal', 'lawyer', 'bci'],
  design: ['bdes', 'b.des', 'fashion design', 'product design', 'game design', 'interior design'],
  bca: ['bachelor of computer applications', 'computer applications', 'coding', 'it degree'],
  mca: ['master of computer applications', 'pg computer applications'],
  
  // Admissions & Eligibility
  admission: ['admissions', 'apply', 'applying', 'application', 'enroll', 'enrollment', 'join', 'registration', 'register', 'seat'],
  admissions: ['admission', 'apply', 'application', 'enrollment', 'registration', 'seats'],
  apply: ['admission', 'application', 'register', 'registration', 'enroll'],
  eligibility: ['eligible', 'criteria', 'requirement', 'requirements', 'cutoff', 'cut-off', 'qualification', 'marks', 'percentage'],
  eligible: ['eligibility', 'criteria', 'requirements', 'qualification', 'marks'],
  entrance: ['exam', 'test', 'entrance exam', 'kcet', 'comedk', 'jee', 'jee main', 'pgcet', 'cat', 'mat', 'clat', 'pulat', 'dat'],
  
  // Jobs & Internships
  placement: ['placements', 'job', 'jobs', 'career', 'careers', 'recruitment', 'recruiter', 'recruiters', 'package', 'ctc', 'salary', 'hiring', 'companies'],
  placements: ['placement', 'job', 'jobs', 'careers', 'packages', 'salary', 'recruitment', 'companies', 'hiring'],
  package: ['packages', 'salary', 'ctc', 'highest package', 'average package', 'pay', 'lpa'],
  packages: ['package', 'salary', 'ctc', 'lpa'],
  highest: ['top', 'maximum', 'peak'],
  salary: ['package', 'ctc', 'highest package', 'average package', 'pay', 'income', 'stipend'],
  internship: ['internships', 'industrial training', 'intern', 'summer internship', 'ppo', 'stipend'],
  
  // Transport
  transport: ['transportation', 'bus', 'buses', 'shuttle', 'route', 'routes', 'commute', 'pickup', 'travel', 'bus pass'],
  transportation: ['transport', 'bus', 'buses', 'shuttle', 'routes'],
  bus: ['buses', 'transport', 'transportation', 'shuttle', 'routes', 'bus route'],
  buses: ['bus', 'transport', 'transportation', 'routes'],
  
  // Facilities & Campus
  facility: ['facilities', 'infrastructure', 'amenities', 'campus', 'labs', 'library', 'sports', 'gym', 'auditorium'],
  facilities: ['facility', 'infrastructure', 'amenities', 'campus'],
  library: ['books', 'koha', 'knimbus', 'reading room', 'e-books', 'journals', 'digital library'],
  lab: ['labs', 'laboratories', 'laboratory', 'workshop', 'mac lab', 'ai lab', 'gpu', 'workstations'],
  sports: ['games', 'cricket', 'football', 'basketball', 'badminton', 'tennis', 'gym', 'athletics', 'kreedotsava', 'fitness'],
  gym: ['gymnasium', 'fitness', 'workout', 'weights', 'trainers'],
  
  // Fests & Clubs
  fest: ['fests', 'events', 'festival', 'invincia', 'cultural', 'celebration', 'hackathon', 'pro-nite', 'concert'],
  invincia: ['fest', 'cultural fest', 'annual fest', 'concert', 'college festival'],
  club: ['clubs', 'societies', 'student clubs', 'rotaract', 'ncc', 'nss', 'acm', 'ieee', 'dsa'],
  clubs: ['club', 'societies', 'student clubs'],
  
  // Location, Navigation & Contact
  location: ['located', 'where', 'place', 'situated', 'reach', 'direction', 'directions', 'distance', 'map', 'maps', 'building', 'block', 'floor', 'navigation', 'guide', 'route', 'spot', 'itgalpur', 'rajanakunte', 'yelahanka'],
  located: ['location', 'where', 'place', 'situated', 'building', 'block', 'floor', 'directions', 'map'],
  where: ['location', 'located', 'place', 'situated', 'reach', 'find', 'directions', 'map', 'navigation', 'guide', 'way'],
  direction: ['directions', 'route', 'reach', 'location', 'where', 'map', 'navigation', 'guide'],
  route: ['directions', 'reach', 'way', 'map', 'navigation', 'guide'],
  reach: ['directions', 'how to reach', 'location', 'route', 'way', 'map'],
  map: ['maps', 'google maps', 'directions', 'location', 'navigation', 'gps', 'route'],
  maps: ['map', 'google maps', 'directions', 'location', 'navigation', 'gps'],
  contact: ['phone', 'mobile', 'call', 'number', 'helpline', 'email', 'mail', 'reach out', 'office', 'inquiry', 'enquiry'],
  timing: ['timings', 'hours', 'working hours', 'opening time', 'closing time', 'schedule'],
  document: ['documents', 'certificates', 'marksheet', 'checklist', 'tc', 'migration'],
  documents: ['document', 'certificates', 'marks card', 'checklist', 'tc']
}

export function tokenize(text: string): string[] {
  if (!text) return []
  
  const rawTokens = text
    .toLowerCase()
    .replace(/b\.tech/g, 'btech')
    .replace(/m\.tech/g, 'mtech')
    .replace(/c\.s\.e/g, 'cse')
    .replace(/\b(b\.des|b\.des)\b/g, 'bdes')
    .replace(/\b(fess|feee)\b/g, 'fees')
    .replace(/\b(fe)\b/g, 'fee')
    .replace(/\b(hostle|hostell)\b/g, 'hostel')
    .replace(/\b(admision|addmission|admisison)\b/g, 'admission')
    .replace(/\b(placment|palcements|placments|placemnt)\b/g, 'placement')
    .replace(/\b(curse|cources|source)\b/g, 'course')
    .replace(/\b(whic|wich)\b/g, 'which')
    .replace(/\b(intrested|intrest)\b/g, 'interested')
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
    .replace(/\b(eligibility|eligibilty|elgibility)\b/g, 'eligibility')
    .replace(/\b(palcements|palcement|placments)\b/g, 'placements')
    .replace(/\b(placment)\b/g, 'placement')
    .replace(/\b(placemnt)\b/g, 'placement')
    .replace(/\b(pckg|pakage)\b/g, 'package')
    .replace(/\b(salry)\b/g, 'salary')
    .replace(/\b(cantin)\b/g, 'canteen')
    .replace(/\b(fee\s+structure)\b/g, 'fees')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length > 0)

  const filtered = rawTokens.filter(t => t.length > 1 && !STOPWORDS.has(t))
  return filtered.length > 0 ? filtered : rawTokens.filter(t => t.length > 1)
}

// Enhanced tokenization with better normalization & typo correction
export function tokenize(text: string): string[] {
  if (!text) return []
  
  const normalized = text
    .toLowerCase()
    .replace(/b\.tech/g, 'btech')
    .replace(/m\.tech/g, 'mtech')
    .replace(/c\.s\.e/g, 'cse')
    .replace(/\b(b\.des|b\.des)\b/g, 'bdes')
    .replace(/\b(fess|feee)\b/g, 'fees')
    .replace(/\b(fe)\b/g, 'fee')
    .replace(/\b(hostle|hostell)\b/g, 'hostel')
    .replace(/\b(admision|addmission|admisison)\b/g, 'admission')
    .replace(/\b(placment|palcements|placments|placemnt)\b/g, 'placement')
    .replace(/\b(curse|cources|source)\b/g, 'course')
    .replace(/\b(whic|wich)\b/g, 'which')
    .replace(/\b(intrested|intrest)\b/g, 'interested')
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
    .replace(/\b(palcements|palcement)\b/g, 'placements')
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

// Expanded tokenization with synonym expansion
export function expandTokensWithSynonyms(tokens: string[]): string[] {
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
  return Array.from(expanded)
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
    
    if (keywordTokens.has(token)) score += 4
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
  
  // Context carry-over boost
  if (contextTokens.length > 0) {
    let contextMatches = 0
    for (const cToken of contextTokens) {
      if (questionTokens.includes(cToken) || keywordTokens.has(cToken)) {
        contextMatches++
      }
    }
    score += contextMatches * 3
  }
  
  // Small length normalization
  const lengthPenalty = Math.max(1, entry.question.split(' ').length / 15)
  return score / lengthPenalty
}

// Context-aware entity resolution
function resolveEntities(queryTokens: string[], contextTokens: string[]): string[] {
  const followUpIndicators = ['its', 'it', 'this', 'that', 'them', 'their', 'there']
  const isFollowUp = queryTokens.some(t => followUpIndicators.includes(t)) || 
                     queryTokens.length <= 3 && queryTokens.some(t => 
                       ['fees', 'fee', 'placement', 'placements', 'eligibility', 'apply', 'admission', 'hostel', 'location'].includes(t))
  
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

function createSuccessResponse(
  entry: KnowledgeEntry, 
  confidence: number, 
  scoredEntries: { entry: KnowledgeEntry; score: number }[],
  contextTokens: string[]
): RetrievalResult {
  // Determine waypoint
  let waypointId = null
  const entryQ = (entry.question + ' ' + (entry.keywords || []).join(' ')).toLowerCase()
  if (entryQ.includes('cafeteria') || entryQ.includes('canteen') || entryQ.includes('food court') || entryQ.includes('ccd')) {
    waypointId = 'cafeteria'
  } else if (entryQ.includes('library') || entryQ.includes('koha') || entryQ.includes('reading room')) {
    waypointId = 'central-library'
  } else if (entryQ.includes('admission office') || entryQ.includes('block a') || entryQ.includes('admin block') || entryQ.includes('reception')) {
    waypointId = 'admin-block'
  } else if (entryQ.includes('hostel') || entryQ.includes('dorm') || entryQ.includes('stay')) {
    waypointId = 'hostels'
  } else if (entryQ.includes('robotics') || entryQ.includes('workshop') || entryQ.includes('lab') || entryQ.includes('computing')) {
    waypointId = 'labs-workshop'
  } else if (entryQ.includes('sports') || entryQ.includes('gym') || entryQ.includes('ground') || entryQ.includes('turf')) {
    waypointId = 'sports-arena'
  } else if (entryQ.includes('clinic') || entryQ.includes('hospital') || entryQ.includes('atm') || entryQ.includes('medical')) {
    waypointId = 'health-atm'
  } else if (entryQ.includes('bus') || entryQ.includes('parking') || entryQ.includes('commute')) {
    waypointId = 'bus-parking'
  } else if (entryQ.includes('engineering') || entryQ.includes('block b') || entryQ.includes('block c') || entryQ.includes('classroom')) {
    waypointId = 'engineering-block'
  } else if (entryQ.includes('location') || entryQ.includes('address') || entryQ.includes('reach') || entryQ.includes('rajanakunte')) {
    waypointId = 'main-gate'
  }

  // Determine related questions
  const relatedQuestions = scoredEntries
    .slice(1, 5)
    .map(item => item.entry.question)
    .filter(q => q !== bestEntry.question)

  // Fallback if score too low
  if (!bestEntry || highestScore < 3.2) {
    return {
      status: 'fallback',
      answer: `I could not locate a verified record matching your exact question: **"${query}"**.\n\nPresidency University information is updated regularly. Here are some quick topics you can ask me about:\n• **Admissions & Eligibility**: Ask *"What is the eligibility for B.Tech CSE?"* or *"How to apply online?"*\n• **Course Fee Structures**: Ask *"What is the fee for B.Tech CSE DevOps?"* or *"MBA fee structure"*\n• **Hostels & Transport**: Ask *"Hostel room fees and mess"* or *"Bus transportation routes"*\n• **Placements**: Ask *"What was the highest placement package?"*\n• **Campus Directions**: Ask *"Where is the cafeteria located?"* or *"Library timings"*\n\nFor personal fee quotes or direct admission counseling, you can reach the official Admissions Office at **+91 90220 92222** / **080 4925 5555** or visit **https://presidencyuniversity.in/**`,
      confidence: Number(confidence.toFixed(2)),
      matchedEntry: scoredEntries[0]?.entry || null,
      category: 'Helpdesk & Support',
      sourceUrl: universityMetadata.officialLinks.mainWebsite,
      sourceTitle: "Presidency University Admissions Helpdesk",
      lastVerifiedDate: universityMetadata.lastVerified,
      relatedQuestions: [
        "What is the eligibility for B.Tech CSE?",
        "What is the fee structure for B.Tech CSE DevOps?",
        "Where is the cafeteria located on campus?",
        "What was the highest placement package?"
      ]
    }
  }
  
  return {
    status: 'success',
    answer: bestEntry.answer,
    confidence: Number(confidence.toFixed(2)),
    matchedEntry: bestEntry,
    category: bestEntry.category,
    sourceUrl: bestEntry.sourceUrl || universityMetadata.officialLinks.mainWebsite,
    sourceTitle: bestEntry.sourceTitle || "Presidency University Official Information",
    lastVerifiedDate: bestEntry.lastVerifiedDate || universityMetadata.lastVerified,
    relatedQuestions: relatedQuestions.slice(0, 4),
    waypointId: waypointId,
    isCampusLocation: Boolean(waypointId)
  }
}

function createFallbackResponse(query: string, confidence: number, matchedEntry: KnowledgeEntry | null): RetrievalResult {
  return {
    status: 'fallback',
    answer: `I could not locate a verified record matching your exact question: **"${query}"**.\n\nPresidency University information is updated regularly. Here are some quick topics you can ask me about:\n• **Admissions & Eligibility**: Ask *"What is the eligibility for B.Tech CSE?"* or *"How to apply online?"*\n• **Course Fee Structures**: Ask *"What is the fee for B.Tech CSE DevOps?"* or *"MBA fee structure"*\n• **Hostels & Transport**: Ask *"Hostel room fees and mess"* or *"Bus transportation routes"*\n• **Placements**: Ask *"What was the highest placement package?"*\n• **Campus Directions**: Ask *"Where is the cafeteria located?"* or *"Library timings"*\n\nFor personal fee quotes or direct admission counseling, you can reach the official Admissions Office at **+91 90220 92222** / **080 4925 5555** or visit **https://presidencyuniversity.in/**`,
    confidence: Number(confidence.toFixed(2)),
    matchedEntry: matchedEntry,
    category: 'Helpdesk & Support',
    sourceUrl: universityMetadata.officialLinks.mainWebsite,
    sourceTitle: "Presidency University Admissions Helpdesk",
    lastVerifiedDate: universityMetadata.lastVerified,
    relatedQuestions: [
      "What is the eligibility for B.Tech CSE?",
      "What is the fee structure for B.Tech CSE DevOps?",
      "Where is the cafeteria located on campus?",
      "What was the highest placement package?"
    ]
  }
}

// Helper functions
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
      return { entry: entry, matchScore: matches }
    })
    .filter(r => r.matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, limit)
    .map(r => r.entry)
}
```

### 4.2 Enhanced Component Structure

### 4.3 Modern Chat Component (TypeScript + Zustand)
```tsx
// src/components/AIChatModal.tsx (simplified)
import { useState, useEffect, useRef, useCallback } from 'react'
import { retrieveAnswer, getPopularSuggestedQuestions } from '@/services/aiRetrievalEngine'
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

  // Auto-scroll to bottom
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
      console.error('Copy failed:', err)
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

  // ... rest of component rendering (same structure as before)
  // But using Zustand store state instead of local useState
}
```

---

## Phase 5: Testing & Validation

### 5.1 Test Setup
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

### 5.2 Test Setup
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

// Mock clipboard
Object.assign(navigator, {
  clipboard: {
    writeText: vi.fn().mockResolvedValue(undefined)
  }
})
```

### 5.3 Sample Tests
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
  }

  it('should handle fee query', () => {
    const result = retrieveAnswer('What is the fee for B.Tech CSE DevOps?')
    expect(result.status).toBe('success')
    expect(result.category).toBe('Fee structure')
    expect(result.confidence).toBeGreaterThan(0.5)
  })

  it('should handle fallback for unknown query', () => {
    const result = retrieveAnswer('Who won the FIFA World Cup 2022?')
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
    await waitFor(() => {
      expect(screen.getByText(/fee for b\.tech cse/i)).toBeInTheMessages()
    })
  })
}
```

---

## Phase 6: Performance & Accessibility

### 5.1 Performance Optimization
- Implement code splitting with React.lazy and Suspense
- Add image optimization with WebP conversion
- Implement lazy loading for images and components
- Add Web Vitals monitoring with Web Vitals library

### 5.2 Accessibility Improvements
- Add ARIA labels to all interactive elements
- Implement proper keyboard navigation
- Ensure focus management between components
- Verify color contrast ratios meet WCAG 2.1 AA
- Add screen reader testing with VoiceOver/TalkBack

### 5.3 Performance Monitoring
- Integrate Web Vitals tracking
- Add Sentry error tracking
- Implement Lighthouse CI for performance monitoring
- Set up performance budgets in CI/CD

---

## Final Notes

The modernization plan provides a clear path forward with measurable milestones. The most critical improvements are:

1. **TypeScript migration** - will prevent numerous bugs and improve developer experience
2. **State management with Zustand** - will eliminate prop drilling and improve performance
3. **React Router v7** - will enable proper routing and code splitting
4. **Modern AI engine** - will improve retrieval accuracy and user experience
5. **Comprehensive testing** - will ensure stability and reliability

The implementation will be done incrementally to maintain stability while significantly improving the codebase quality.