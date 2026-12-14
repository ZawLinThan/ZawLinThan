import CampusDemo from "./CampusDemo";
import HomeActions from "./HomeActions";
export default function Hero() {
  return (
    <section className="intro wrap" aria-labelledby="hero-title">
      <div>
        <div className="available">Open to internships &amp; co-ops</div>
        <h1 id="hero-title">Zaw Lin Than</h1>
        <p className="headline">I build AI tools and full-stack apps.</p>
        <p>
          I’m a computer science student at <strong>Georgia Tech</strong>. I
          lead a six-person team building Folio, an AI study assistant.
        </p>
        <HomeActions />
      </div>
      <CampusDemo />
    </section>
  );
}
