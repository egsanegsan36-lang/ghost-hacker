import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const UIContext = createContext(null)

export function UIProvider({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [navCollapsed, setNavCollapsed] = useState(false)
  const [quickView, setQuickView] = useState(null)

  const toggleNav = useCallback(() => setNavCollapsed((value) => !value), [])
  const openQuickView = useCallback((product) => setQuickView(product), [])
  const closeQuickView = useCallback(() => setQuickView(null), [])

  const value = useMemo(
    () => ({
      sidebarOpen,
      setSidebarOpen,
      navCollapsed,
      toggleNav,
      quickView,
      openQuickView,
      closeQuickView
    }),
    [sidebarOpen, navCollapsed, toggleNav, quickView, openQuickView, closeQuickView]
  )

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>
}

export function useUI() {
  const context = useContext(UIContext)
  if (!context) throw new Error('useUI must be used inside UIProvider')
  return context
}
