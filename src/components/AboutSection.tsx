import Terminal from "./Terminal";
export default function AboutSection() {
  return (
    <section tabIndex={-1} id="about" className="wrap block-section bio-grid">
      <div>
        <h2>About me</h2>
        <p>
          I’m a computer science student at Georgia Tech in Atlanta. I’m
          particularly interested in how software finds useful connections in
          large amounts of data.
        </p>
        <p>
          For Folio, that means finding the right passage in a stack of lecture
          notes. For Bond, it means tracing mutual friendships to suggest people
          you might know.
        </p>
        <p>
          At GT WebDev, I lead the six-person team building Folio and work on
          the document processing and search pipeline.
        </p>
      </div>
      <Terminal />
    </section>
  );
}
