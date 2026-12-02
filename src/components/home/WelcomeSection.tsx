import type { Translation } from '../../locales'
import { HeroMedia } from './HeroMedia'
import { WelcomeCopy } from './WelcomeCopy'

export function WelcomeSection({ copy }: { copy: Translation['home'] }) {
  return (
    <section className="welcome" aria-labelledby="welcome-title">
      <WelcomeCopy copy={copy} />
      <HeroMedia alt={copy.hero.alt} />
    </section>
  )
}
