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
    selectedMapWaypoint: null,
    selectedWaypoint: null,
    mobileMenuOpen: false,
    moreDropdownOpen: false
  })
}))