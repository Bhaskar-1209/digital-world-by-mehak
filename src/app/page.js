import { SiteHeader, SiteFooter } from "./components/SiteShell";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="content-wrapper">
        <section className="page-hero">
          <div className="hero-content">
            <p className="eyebrow">Digital growth made simple</p>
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
              <a href="/contact-us/" className="btn-secondary">
                Contact Us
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
            <p>
              Powerful digital services that help your brand stand out and grow
              online.
            </p>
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
                Get stunning designs including posters, logos, and branding
                materials.
              </p>
            </article>
            <article className="card">
              <img
                src="https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=800"
                alt="Digital Gifts"
              />
              <h3>Digital Gifts</h3>
              <p>
                Make moments special with digital invitations, video reels, and
                personalized gift designs.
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
              <p className="eyebrow">About Us</p>
              <h2>DigitalWorldByMehak</h2>
              <p>
                DigitalWorldByMehak is your one-stop solution for all digital
                needs. From marketing and branding to creative digital gifts,
                we deliver quality services that help your business grow online.
              </p>
              <a href="/about-us/" className="btn-primary">
                Learn More
              </a>
            </div>
          </div>
        </section>

        <section className="contact-preview section-block">
          <div className="section-header">
            <h2>Contact Us</h2>
            <p>
              Have a project in mind? Let’s connect and create something amazing
              together.
            </p>
          </div>
          <div className="contact-layout">
            <div className="contact-info">
              <p>
                <strong>Email:</strong> sainimehak073@gmail.com
              </p>
              <p>
                <strong>Phone:</strong> +91 8950572345
              </p>
              <p>
                <strong>Location:</strong> India
              </p>
            </div>
            <a href="/contact-us/" className="btn-secondary">
              Send a Message
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
