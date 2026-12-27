import { create } from 'zustand'
import { CATEGORIES } from '@/constants/categories'
import { KNOWLEDGE_BASE } from '@/constants/knowledgeBase'
import { createNavigation } from '@/stores/navigation'
import { loadJSON, saveJSON } from '@/utils/storage'
import { searchItems } from '@/utils/search'
import { HOME, type Route } from '@/utils/route'
import type { QAItem, TabId } from '@/types/qa'
import type { QAStore } from '@/types/store'
import { addRecentSearch, loadRecentSearches, storeRecentSearches } from '@/utils/recentSearch'

const tabRoot = (tab: TabId): Route => ({ ...HOME, tab })

export const useQAStore = create<QAStore>((set, get) => {
  const allItems = () => [...KNOWLEDGE_BASE, ...get().userQuestions]

  const currentRoute = (): Route => {
    const { activeTab, category, selectedItem, searchQuery, calcOpen } = get()
    return { tab: activeTab, category, id: selectedItem?.id ?? null, query: searchQuery, calc: calcOpen }
  }

  const navigation = createNavigation({
    // 없는 id 는 홈, 없는 카테고리는 카테고리 목록
    resolve: (route) => {
      if (route.id && !allItems().some((i) => i.id === route.id)) return HOME
      if (route.category && !CATEGORIES.some((c) => c.id === route.category)) {
        return { ...route, category: null }
      }
      return route
    },
    current: currentRoute,
    apply: ({ tab, category, id, query, calc }, scrollY) => {
      set({
        activeTab: tab,
        category,
        selectedItem: allItems().find((i) => i.id === id) ?? null,
        searchQuery: query,
        searchResults: searchItems(allItems(), query),
        calcOpen: calc,
        ...(scrollY === undefined ? {} : { scroll: { y: scrollY } }),
      })
    },
  })

  return {
    activeTab: 'search',
    category: null,
    calcOpen: false,
    sortBy: 'recommended',
    scroll: { y: 0 },
    searchQuery: '',
    searchResults: [],
    favorites: loadJSON<string[]>('favorites', []),
    userQuestions: loadJSON<QAItem[]>('userQuestions', []),
    recentSearches: loadRecentSearches(),
    selectedItem: null,
    likesMap: loadJSON<Record<string, number>>('likes', {}),

    startNavigation: () => navigation.start(),

    setActiveTab: (tab) => navigation.push(tabRoot(tab)),

    openCategory: (category) => navigation.push({ ...tabRoot('browse'), category }),

    closeCategory: () => navigation.up(tabRoot('browse')),

    setCalcOpen: (open) => {
      if (open) navigation.push({ ...tabRoot('browse'), calc: true })
      else navigation.up(tabRoot('browse'))
    },

    setSortBy: (sortBy) => set({ sortBy }),

    typeSearch: (query) => navigation.type(query),

    search: (query) => navigation.push({ ...HOME, query }, true),

    saveRecentSearch: (query) => {
      const next = addRecentSearch(get().recentSearches, query)
      storeRecentSearches(next)
      set({ recentSearches: next })
    },

    clearRecentSearches: () => {
      storeRecentSearches([])
      set({ recentSearches: [] })
    },

    toggleFavorite: (id) => {
      const { favorites } = get()
      const next = favorites.includes(id) ? favorites.filter((f) => f !== id) : [...favorites, id]
      saveJSON('favorites', next)
      set({ favorites: next })
    },

    addUserQuestion: (item) => {
      const { userQuestions } = get()
      const newItem: QAItem = {
        ...item,
        id: `user-${Date.now()}`,
        likes: 0,
        isUserAdded: true,
        createdAt: new Date().toISOString(),
      }
      const next = [newItem, ...userQuestions]
      saveJSON('userQuestions', next)
      set({ userQuestions: next })
    },

    deleteUserQuestion: (id) => {
      const { userQuestions, favorites } = get()
      const next = userQuestions.filter((q) => q.id !== id)
      const nextFavs = favorites.filter((f) => f !== id)
      saveJSON('userQuestions', next)
      saveJSON('favorites', nextFavs)
      set({ userQuestions: next, favorites: nextFavs })
    },

    setSelectedItem: (item) => {
      if (item) {
        navigation.push({ ...currentRoute(), id: item.id })
        return
      }
      const category = get().selectedItem?.category ?? null
      navigation.back({ ...tabRoot('browse'), category })
    },

    toggleHelpful: (id) => {
      const { [id]: count = 0, ...others } = get().likesMap
      const next = count > 0 ? others : { ...others, [id]: 1 }
      saveJSON('likes', next)
      set({ likesMap: next })
    },

    importData: (userQuestions, favorites, likesMap) => {
      saveJSON('userQuestions', userQuestions)
      saveJSON('favorites', favorites)
      saveJSON('likes', likesMap)
      set({ userQuestions, favorites, likesMap })
    },
  }
})
