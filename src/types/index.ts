// Core type definitions for the College FAQ Chatbot

// ---------- Chat Types ----------
export interface ChatMessage {
  id: number
  sender: 'user' | 'assistant'
  text: string
  timestamp: string
  category?: string
  confidence?: number
  status?: 'found' | 'fallback' | 'error' | 'greeting' | 'identity' | 'overview' | 'gratitude' | 'acknowledgement' | 'farewell' | 'help' | 'empty'
  sourceUrl?: string
  sourceTitle?: string
  lastVerifiedDate?: string
  relatedQuestions?: string[]
  waypointId?: string
  isCampusLocation?: boolean
  feedback?: 'up' | 'down'
  copied?: boolean
  speaking?: boolean
}

export interface ChatState {
  messages: ChatMessage[]
  isTyping: boolean
  inputValue: string
  currentQuery: string
}

// ---------- AI Retrieval Types ----------
export interface RetrievalOptions {
  lastTopic?: string
  preferredCategory?: string | null
}

export interface RetrievalResult {
  status: 'success' | 'fallback' | 'greeting' | 'identity' | 'overview' | 'gratitude' | 'acknowledgement' | 'farewell' | 'help' | 'empty' | 'error'
  answer: string
  confidence: number
  category: string
  matchedEntry?: KnowledgeEntry | null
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

// ---------- Campus Map Types ----------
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

// ---------- Theme Types ----------
export type Theme = 'light' | 'dark'

// ---------- Navigation Types ----------
export interface NavLink {
  id: string
  label: string
  fullLabel?: string
}

// ---------- User Types ----------
export interface UserPreferences {
  theme: Theme
  language: string
  notifications: boolean
  chatHistory: boolean
}

export interface User {
  id: string
  name: string
  email?: string
  preferences: UserPreferences
}

// ---------- Admin Types ----------
export interface QueryLog {
  id: string
  query: string
  response: string
  confidence: number
  status: string
  timestamp: Date
  userId?: string
}

export interface AdminStats {
  totalQueries: number
  successfulQueries: number
  fallbackRate: number
  avgConfidence: number
  topCategories: { category: string; count: number }[]
  recentQueries: QueryLog[]
}

// ---------- Component Props Interfaces ----------
export interface AIChatModalProps {
  isOpen: boolean
  onClose: () => void
  fullPageMode?: boolean
  initialQuery?: string
  onOpenMap?: (waypointId?: string) => void
}

export interface QuickSearchModalProps {
  isOpen: boolean
  onClose: (open?: boolean) => void
  onSelectQuestion: (question: string) => void
  setActivePage: (page: string) => void
}

export interface CampusMapModalProps {
  isOpen: boolean
  onClose: () => void
  onAskAI: (query: string) => void
  initialWaypointId?: string | null
}

export interface Topic23ExplainerModalProps {
  isOpen: boolean
  onClose: () => void
  onRunDemoQuery?: (query: string) => void
}

export interface NavbarProps {
  activePage: string
  setActivePage: (page: string) => void
  onOpenSearch: () => void
  onOpenAIChat: () => void
  theme: Theme
  toggleTheme: () => void
  onOpenMap?: (waypointId?: string) => void
  onOpenExplainer?: () => void
}

export interface FooterProps {
  setActivePage: (pageId: string) => void
  onOpenAIChat?: () => void
  onOpenMap?: (waypointId?: string) => void
}

export interface PageProps {
  setActivePage: (page: string) => void
  onAskAI: (query: string) => void
  onOpenMap: (waypointId?: string) => void
  onOpenExplainer?: () => void
  initialQuery?: string
}

// ---------- Utility Type Helpers ----------
export type Sentiment = 'positive' | 'negative'

export interface FeedbackState {
  [messageId: number]: Sentiment
}

export interface CopyState {
  [messageId: number]: boolean
}

export interface SpeakingState {
  [messageId: number]: boolean
}