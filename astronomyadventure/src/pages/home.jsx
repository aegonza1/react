
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <main>
        {/* Main hero section */}
        <section className="mainimage" id="mainimage">
          <div className="mainimagecontent">
            <h1>
              YOUR JOURNEY
              <br />
              STARTS HERE
            </h1>
            <p>
              Embark on an incredible journey through the cosmos and discover the wonders of the universe. Through this site you can
              explore constellations, learn about celestial objects, and gain a deeper understanding of the vastness of space.
            </p>

            <Link to="/login" className="primary-button">
              Join to learn more
            </Link>
          </div>
        </section>

        {/* Discover section */}
        <section className="space-section" id="discover">
          <div className="space-title">
            <h2>
              GALAXIES.
              <br />
              STARS.
              <br />
              PLANETS.
            </h2>
            <p>The universe is vast and full of wonders waiting to be discovered. You can explore it all through our interactive guides and resources.</p>
          </div>
        </section>
      </main>

      
    </>
  );
}

export default Home;

