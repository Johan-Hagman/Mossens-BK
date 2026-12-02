import { SiteLayout } from './components/SiteLayout'
import { useHashPage } from './hooks/useHashPage'
import { useLanguage } from './hooks/useLanguage'
import { ComingSoonPage } from './pages/ComingSoonPage'
import { HomePage } from './pages/HomePage'
import './App.css'

export default function App() {
  const page = useHashPage()
  const { language, setLanguage, copy } = useLanguage()

  return (
    <SiteLayout
      page={page}
      language={language}
      copy={copy}
      onLanguageChange={setLanguage}
    >
      {page === 'home' ? (
        <HomePage copy={copy} />
      ) : (
        <ComingSoonPage section={page} copy={copy} />
      )}
    </SiteLayout>
  )
}
