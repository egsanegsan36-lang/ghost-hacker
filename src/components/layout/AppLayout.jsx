import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useUI } from '../../store/UIContext'
import { cx } from '../../lib/format'
import Sidebar from './Sidebar'
import TopBar from './TopBar'
import Footer from './Footer'
import MobileTabBar from './MobileTabBar'
import Toasts from './Toasts'
import QuickView from '../product/QuickView'

export default function AppLayout() {
  const { pathname } = useLocation()
  const { navCollapsed } = useUI()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="min-h-screen">
      <Sidebar />

      <div
        className={cx(
          'transition-[margin] duration-500 ease-out',
          navCollapsed ? 'lg:mr-0' : 'lg:mr-[288px] xl:mr-[312px]'
        )}
      >
        <div className="mx-auto w-full max-w-[1260px] px-4 pb-28 sm:px-6 lg:px-6 lg:pb-10 xl:px-8">
          <TopBar />
          <main>
            <Outlet />
          </main>
          <Footer />
        </div>
      </div>

      <MobileTabBar />
      <QuickView />
      <Toasts />
    </div>
  )
}
