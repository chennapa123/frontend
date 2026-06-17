import "../index.css";

function Testimonial() {
  return (
    <>
      <div className="testimonial" id="testimonial">
        <h2 className="font testimonial-title">Testimonials</h2>

        <div className="testimonial-cards">
          <div className="card">
            <p>
              "Ramayanam is not just a story — it is a guide to living a life
              of honesty and devotion."
            </p>
            <div className="testimonial-author">- Priya Sharma</div>
          </div>

          <div className="card">
            <p>
              "Hanuman's devotion to Raama teaches us the true meaning of
              loyalty and selfless service."
            </p>
            <div className="testimonial-author">- Rajesh Kumar</div>
          </div>

          <div className="card">
            <p>
              "Every time I read Ramayanam, I learn something new about dharma
              and the strength of good over evil."
            </p>
            <div className="testimonial-author">- Ananya Patel</div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Testimonial;
