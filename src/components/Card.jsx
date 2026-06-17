import "../index.css";

function Card() {
  return (
    <>
      <div className="cards" id="cards">
        <h2 className="font cards-title">Characters of Ramayanam</h2>

        <div className="cards-row">
          <div className="card">
            <div className="card-image">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSodu51_uOv6N1txxF1T96xqV4c78wjbzf4UqBQvcRAQ&s=10"
                alt="Raama"
              />
            </div>
            <h3 className="font">Raama</h3>
            <p>
              The seventh avatar of Lord Vishnu and the hero of Ramayanam. He is
              known for his righteousness, bravery, and devotion to dharma.
            </p>
          </div>

          <div className="card">
            <div className="card-image">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT87rn8_5jy9qVZ-1WCMVi97CCel92HXO0BZ_QHk9p6Qg&s=10"
                alt="Hanuman"
              />
            </div>
            <h3 className="font">Hanuman</h3>
            <p>
              The mighty vanara warrior and greatest devotee of Raama. He
              crossed the ocean to Lanka and helped reunite Raama with Sitha.
            </p>
          </div>

          <div className="card">
            <div className="card-image">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXUpZyWIgR98tn5P1XCZb0anPIe63I3jYg9oVQVzaIdw&s=10"
                alt="Sitha"
              />
            </div>
            <h3 className="font">Sitha</h3>
            <p>
              The noble wife of Raama and daughter of King Janaka. She is a
              symbol of purity, patience, and unwavering devotion.
            </p>
          </div>

          <div className="card">
            <div className="card-image">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDfRIADOVHdzwSCH87gEXK4mZn5cMbipBIsO6iXK9ZxuLTqxl96-CPPow&s=10"
                alt="Raavan"
              />
            </div>
            <h3 className="font">Raavan</h3>
            <p>
              The ten-headed king of Lanka and the main antagonist. A powerful
              scholar and warrior who was defeated for his arrogance and evil.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Card;
