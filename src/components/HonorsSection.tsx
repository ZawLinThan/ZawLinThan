const honors = [
  [
    "HackATL",
    "4th place and honorable mention among roughly 60 teams",
    "Oct 2026",
  ],
  [
    "AMATYC Student Math League",
    "6th place at Santa Monica College",
    "Apr 2026",
  ],
  [
    "Phi Theta Kappa Honors in Action",
    "3rd place in the Nevada and California region",
    "Mar 2026",
  ],
  ["Jack Kent Cooke Transfer Scholarship", "Semifinalist", "Mar 2026"],
];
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
