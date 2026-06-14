import { SiteHeader, SiteFooter } from "./components/SiteShell";
import { ContactForm } from "./components/ContactForm";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="home-page">
        <section className="page-hero">
          <div className="hero-content">
            <h1>
              Grow Your Business with <span>Digital Solutions</span>
            </h1>
            <p className="hero-copy">
              We help businesses grow with powerful digital marketing,
              creative designing, and unique digital gift solutions.
            </p>
            <div className="hero-actions">
              <a href="/services/" className="btn-primary">
                Explore Services
              </a>
            </div>
          </div>
          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900"
              alt="Digital marketing and design"
            />
          </div>
        </section>

        <section className="section-block">
          <div className="section-header">
            <h2>Our Services</h2>
          </div>
          <div className="services-grid">
            <article className="card">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800"
                alt="Digital Marketing"
              />
              <h3>Digital Marketing</h3>
              <p>
                Boost your brand visibility with SEO, social media marketing,
                and targeted advertising strategies.
              </p>
            </article>
            <article className="card">
              <img
                src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800"
                alt="Creative Designing"
              />
              <h3>Creative Designing</h3>
              <p>
                Get stunning designs including posters, logos, visiting cards,
                and branding materials.
              </p>
            </article>
            <article className="card">
              <img
                src="https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=800"
                alt="Digital Gifts"
              />
              <h3>Digital Gifts</h3>
              <p>
                Make moments special with digital invitations, birthday videos,
                reels, and personalized gift designs.
              </p>
            </article>
          </div>
        </section>

        <section className="about-block section-block">
          <div className="about-layout">
            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1492724441997-5dc865305da7?w=900"
                alt="Creative digital work"
              />
            </div>
            <div className="about-text">
              <h2>About Us</h2>
              <p>
                DigitalWorldByMehak is your one-stop solution for all digital
                needs. From marketing and branding to creative digital gifts,
                we deliver quality services that help your business grow online.
              </p>
            </div>
          </div>
        </section>

        <section className="contact-preview section-block">
          <div className="section-header">
            <h2>Contact Us</h2>
          </div>
          <ContactForm className="home-contact-form" source="Home Page" />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
