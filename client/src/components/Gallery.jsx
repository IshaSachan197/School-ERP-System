import school from "../school.png";

function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <h2>School Gallery</h2>

      <p className="gallery-intro">
        Take a look at our school and learning environment.
      </p>

      <div className="gallery-container">

        <div className="gallery-card">
          <img
            src={school}
            alt="Ideal Children's Paradise Public School"
          />
          <h3>Our School Campus</h3>
        </div>

        <div className="gallery-card">
          <img
            src={school}
            alt="School Campus"
          />
          <h3>School Environment</h3>
        </div>

        <div className="gallery-card">
          <img
            src={school}
            alt="School Building"
          />
          <h3>Our School</h3>
        </div>

      </div>
    </section>
  );
}

export default Gallery;