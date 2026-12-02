import clubHero from '../../assets/mossen-hero.jpeg'

export function HeroMedia({ alt }: { alt: string }) {
  return (
    <div className="hero-media">
      <img src={clubHero} alt={alt} />
    </div>
  )
}
