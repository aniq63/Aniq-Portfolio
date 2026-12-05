export default function Marquee() {
  const items = [
    { text: 'MACHINE LEARNING', accent: false },
    { text: 'GENERATIVE AI', accent: true },
    { text: 'RAG SYSTEMS', accent: false },
    { text: 'PRODUCTION ML', accent: true },
    { text: 'LLM APPS', accent: false },
    { text: 'MLOPS', accent: true },
    { text: 'DATA TO DEPLOYMENT', accent: false },
  ]

  const track = [...items, ...items]

  return (
    <div className="marquee section-dark" aria-hidden="true">
      <div className="marquee__track">
        {track.map((item, index) => (
          <span className={`marquee__item ${item.accent ? 'is-accent' : ''}`} key={`${item.text}-${index}`}>
            <span className="marquee__text">{item.text}</span>
            <span className="marquee__star">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
