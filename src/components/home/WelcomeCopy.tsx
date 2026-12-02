import type { Translation } from '../../locales'

export function WelcomeCopy({ copy }: { copy: Translation['home'] }) {
  return (
    <div className="welcome-copy">
      <p className="eyebrow">{copy.eyebrow}</p>
      <h1 id="welcome-title">
        {copy.titleFirst}
        <br />
        <span>{copy.titleSecond}</span>
      </h1>
      <p className="welcome-description">{copy.description}</p>
      <a className="primary-link" href="#teams">
        {copy.explore} <span aria-hidden="true">↗</span>
      </a>
    </div>
  )
}
