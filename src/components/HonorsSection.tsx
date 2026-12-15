import { honors } from "../data/honors";
export default function HonorsSection() {
  return (
    <section id="honors" className="wrap block-section divided">
      <h2>Honors &amp; awards</h2>
      <ul>
        {honors.map(([name, award, date]) => (
          <li key={name}>
            <div>
              <h3>{name}</h3>
              <p>{award}</p>
            </div>
            <small>{date}</small>
          </li>
        ))}
      </ul>
    </section>
  );
}
