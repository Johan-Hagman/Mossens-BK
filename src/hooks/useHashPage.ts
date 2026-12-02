import { useEffect, useState } from 'react'
import { isSectionId, type PageId } from '../data/sections'

const getPageFromHash = (): PageId => {
  const hash = window.location.hash.slice(1)
  return isSectionId(hash) ? hash : 'home'
}

export function useHashPage(): PageId {
  const [page, setPage] = useState<PageId>(getPageFromHash)

  useEffect(() => {
    const syncPage = () => setPage(getPageFromHash())
    window.addEventListener('hashchange', syncPage)
    return () => window.removeEventListener('hashchange', syncPage)
  }, [])

  return page
}
