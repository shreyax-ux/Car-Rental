import Footer from "../components/Footer";
import HeroPages from "../components/HeroPages";

// 👉 Internal image import
import DevImage from "../images/me.jpg";

function Team() {
  return (
    <>
      <section className="team-page">
        <HeroPages name="Our Team" />

        <div className="container">
          <div className="team-container">
            <div className="team-container__box">
              <div className="team-container__box__img-div">
                <img src={DevImage} alt="Developer" />
              </div>

              <div className="team-container__box__descr">
                <h3>Shreya </h3>
                <p>Full Stack Developer</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Banner */}
        <div className="book-banner">
          <div className="book-banner__overlay"></div>
          <div className="container">
            <div className="text-content">
              <h2>Book a car by getting in touch with us</h2>
              <span>
                <i className="fa-solid fa-phone"></i>
                <h3>(123) 456-7869</h3>
              </span>
            </div>
          </div>
        </div>

        <Footer />
      </section>
    </>
  );
}

export default Team;
