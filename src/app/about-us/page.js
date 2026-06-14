import { SiteHeader, SiteFooter } from "../components/SiteShell";

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="content-wrapper">
        <section className="page-hero">
          <div className="hero-content">
            <p className="eyebrow">About Us</p>
            <h1>
              About <span>DigitalWorldByMehak</span>
            </h1>
            <p className="hero-copy">
              Your trusted partner for digital growth, creative design, and
              personalized digital experiences.
            </p>
          </div>
        </section>

        <section className="section-block">
          <div className="about-layout">
            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900"
                alt="About digital services"
              />
            </div>
            <div className="about-text">
              <h2>Who We Are</h2>
              <p>
                DigitalWorldByMehak is a creative digital service platform that
                helps businesses and individuals build a strong online
                presence. We specialize in digital marketing, designing, and
                digital gifting solutions.
              </p>
              <p>
                Our goal is to combine creativity with strategy to deliver
                impactful results that help brands grow and stand out in the
                digital world.
              </p>
            </div>
          </div>
        </section>

        <section className="section-block mission">
          <div className="section-header">
            <h2>Our Mission</h2>
            <p>
              Our mission is to empower businesses and individuals with
              innovative digital solutions. We aim to deliver high-quality
              services that enhance brand identity, increase visibility, and
              create memorable digital experiences.
            </p>
          </div>
        </section>

        <section className="section-block">
          <div className="section-header">
            <h2>Our Creative Work</h2>
          </div>
          <div className="team-grid">
            <article className="card">
              <img
                src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600"
                alt="Digital Marketing"
              />
              <h3>Digital Marketing</h3>
              <p>SEO, social media & ads.</p>
            </article>
            <article className="card">
              <img
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600"
                alt="Creative Designing"
              />
              <h3>Creative Designing</h3>
              <p>Posters, logos & branding.</p>
            </article>
            <article className="card">
              <img
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600"
                alt="Digital Gifts"
              />
              <h3>Digital Gifts</h3>
              <p>Invitations, videos & reels.</p>
            </article>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
