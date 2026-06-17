import "../index.css";

function About() {
  return (
    <>
      <div className="about" id="about">
        <div className="about-section">
          <h2 className="font">About Ramayanam</h2>
          <p>
            Ramayanam is an ancient Sanskrit epic that narrates the life of
            Prince Raama of Ayodhya. It covers his exile, the abduction of
            Sitha, the search for her, and the great war in Lanka.
          </p>
        </div>

        <div className="about-section">
          <h2 className="font">Lessons</h2>
          <p>
            The epic teaches the values of truth, duty, devotion, and sacrifice.
            Characters like Raama, Sitha, Laxman, and Hanuman inspire people to
            live with courage, humility, and faith in dharma.
          </p>
        </div>
      </div>
    </>
  );
}

export default About;
