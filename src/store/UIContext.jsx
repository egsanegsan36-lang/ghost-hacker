import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const UIContext = createContext(null)

export function UIProvider({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [quickView, setQuickView] = useState(null)

  const openQuickView = useCallback((product) => setQuickView(product), [])
  const closeQuickView = useCallback(() => setQuickView(null), [])

  const value = useMemo(
    () => ({ sidebarOpen, setSidebarOpen, quickView, openQuickView, closeQuickView }),
    [sidebarOpen, quickView, openQuickView, closeQuickView]
  )

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>
}

export function useUI() {
  const context = useContext(UIContext)
  if (!context) throw new Error('useUI must be used inside UIProvider')
  return context
}
