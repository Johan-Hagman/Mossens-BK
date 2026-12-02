import type { Translation } from '../locales'
import { ClubNote } from '../components/home/ClubNote'
import { SectionNavigation } from '../components/home/SectionNavigation'
import { WelcomeSection } from '../components/home/WelcomeSection'

export function HomePage({ copy }: { copy: Translation }) {
  return (
    <>
      <WelcomeSection copy={copy.home} />
      <SectionNavigation copy={copy} />
      <ClubNote text={copy.home.clubNote} />
    </>
  )
}
