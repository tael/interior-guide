import { useEffect, useLayoutEffect } from 'react'
import { useFocusOnScreenChange } from '@/hooks/useFocusOnScreenChange'
import { useQAStore } from '@/stores/qaStore'
import { ErrorBoundary } from '@/components/common/ErrorBoundary'
import { ScrollToTop } from '@/components/common/ScrollToTop'
import { AddFab } from '@/components/common/AddFab'
import { Header } from '@/components/layout/Header'
import { BottomNav } from '@/components/layout/BottomNav'
import { SearchPage } from '@/components/home/SearchPage'
import { BrowsePage } from '@/components/browse/BrowsePage'
import { AddPage } from '@/components/add/AddPage'
import { FavoritesPage } from '@/components/favorites/FavoritesPage'
import { QADetail } from '@/components/qa/QADetail'

export default function App() {
  const { activeTab, selectedItem, tool, scroll, startNavigation } = useQAStore()

  useEffect(() => startNavigation(), [startNavigation])
  // 첫 주소를 연 뒤의 화면을 기준으로 삼도록 startNavigation 다음에 부른다
  useFocusOnScreenChange()
  // 최신 브라우저의 scrollTo 는 Promise 를 돌려주므로 effect 의 반환값으로 내보내지 않는다
  useLayoutEffect(() => {
    window.scrollTo(0, scroll.y)
  }, [scroll])

  const renderPage = () => {
    if (selectedItem) return <QADetail />
    switch (activeTab) {
      case 'search':
        return <SearchPage />
      case 'browse':
        return <BrowsePage />
      case 'add':
        return <AddPage />
      case 'favorites':
        return <FavoritesPage />
    }
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-canvas flex justify-center">
        <div className="w-full max-w-[430px] relative md:max-w-6xl">
          <Header />
          <main className="pt-14 pb-40 min-h-screen md:pt-[72px] md:pb-24">
            <div key={activeTab + (selectedItem?.id ?? tool ?? '')} className="fade-in">{renderPage()}</div>
          </main>
          <AddFab />
          <ScrollToTop />
          <BottomNav />
        </div>
      </div>
    </ErrorBoundary>
  )
}
