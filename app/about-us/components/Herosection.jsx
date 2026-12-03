'use client';
import "./hero.css"
const Herosection = () => {
  return (
    <div className="aboutus-hero">
      <div className="container d-flex flex-column flex-lg-row align-items-center">
        {/* Left Content */}
        <div className="col-lg-6 mb-4 mb-lg-0">
          <h1 className="section-main-title" style={{ textAlign: 'left', margin: '0 0 20px 0', padding: 0 }}>
            <span className="text-shine">About Us</span>
          </h1>
          <p className="text-lg">
            Urbancode Edutech Solutions Pvt. Ltd. is a career-focused IT and non-IT training
            institute serving learners in Velachery, Pallikaranai, Tirunelveli and live online.
            We deliver practical training in Full Stack Development, Cloud Computing, Data Science,
            AI &amp; Machine Learning, Cybersecurity, Software Testing, Digital Marketing, SAP,
            Medical Coding and Kids Coding—paired with Tamil and English mentor support,
            portfolio projects, placement assistance, and Study Abroad counselling exclusively
            at our Velachery, Chennai branch.
          </p>
        </div>

        {/* Right Image */}
        <div className="col-lg-6 d-flex justify-content-center">
          <img src="/images/about/about_siva.webp" alt="About Us" className="about-image" />
        </div>
      </div>
    </div>
  );
};

export default Herosection;