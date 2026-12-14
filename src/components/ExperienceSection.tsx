import { timeline } from "../data/experience";
export default function ExperienceSection() {
  return (
    <section
      tabIndex={-1}
      id="experience"
      className="wrap block-section divided"
    >
      <h2>Experience &amp; leadership</h2>
      <div>
        {timeline.map((item) => (
          <article key={item.title}>
            <small>{item.date}</small>
            <h3>{item.title}</h3>
            <strong>{item.organization}</strong>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
