

function Constellations() {
  return (
    <main>
      <section className="space-section" id="discover">

        <div className="space-title">
          <h2>CONSTELLATIONS.</h2>
        </div>

        <div className="info">
          <img src={`${import.meta.env.BASE_URL}const.png`} alt="Constellations" />

          <p>
            Constellations are not actual objects in the sky.
            They are made from humans connecting the stars and
            adding myths. Most constellations are named after
            Greek mythology stories.

            An example would be Orion. Many people can spot his
            constellation through the stars called Orion's Belt.
            There are 88 officially recognized constellations.
            Since constellations are determined by perspective,
            the stars in a constellation are not close to each
            other at all.
          </p>
        </div>

      </section>
    </main>
  );
}

export default Constellations;
