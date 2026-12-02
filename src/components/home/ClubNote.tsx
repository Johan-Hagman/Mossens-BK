import clubLogotype from '../../assets/mossen-logo.png'

export function ClubNote({ text }: { text: string }) {
  return (
    <section className="club-note">
      <img src={clubLogotype} alt="" />
      <p>{text}</p>
    </section>
  )
}
