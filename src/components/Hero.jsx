import "../index.css";

function Hero() {
  return (
    <>
      <div className="hero" id="hero">
        <div className="right hero-section hero-image">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo4Vus9NLblBzQC7kw2SBUkUhu4WLqpyP3g3fA9vGR4g&s=10"
            alt="Ramayanam"
          />
        </div>

        <div className="left hero-section">
          <div>
            <h1 className="font">RAAMAYANAM</h1>
          </div>

          <div>
            <p>
              Ramayanam is one of the greatest epics of India, written by sage
              Valmiki. It tells the story of Prince Rama, his wife Sita, and his
              loyal brother Lakshmana. When Sita is taken to Lanka by Ravana,
              Rama with the help of Hanuman and the vanara army fights to bring
              her back. The epic teaches dharma, devotion, courage, and the
              victory of good over evil.
            </p>
          </div>

          <div className="hero-meta">
            <div>17/06/2026</div>
            <div>02:30 PM</div>
            <div>Chennapa Naidu</div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
