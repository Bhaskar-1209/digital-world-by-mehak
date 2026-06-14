import { SiteHeader, SiteFooter } from "./components/SiteShell";
import { ContactForm } from "./components/ContactForm";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="home-page">
        <section className="page-hero">
          <div className="hero-content">
            <p className="hero-kicker">Digital solutions that drive growth</p>
            <h1>
              Digital Services That Build <span>Your Business</span>
            </h1>
            <p className="hero-copy">
              We help brands grow online with modern websites, powerful
              marketing strategies and creative digital solutions that deliver
              real results.
            </p>
            <div className="hero-actions">
              <a href="/services/" className="btn-primary">
                Explore Services
              </a>
              {/* <a href="/contact-us/" className="btn-secondary hero-outline">
                Watch Intro
              </a> */}
            </div>
          </div>
          <div className="hero-visual" aria-label="Digital services dashboard preview">
            <div className="visual-ring" />
            <div className="plant-shape">
              <span />
              <span />
              <span />
            </div>
            <div className="floating-card design-card">
              <span className="mini-window" />
              <p>Website<br />Design</p>
            </div>
            <div className="floating-card marketing-card">
              <span className="megaphone" />
              <p>Digital<br />Marketing</p>
              <div className="mini-bars">
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
            <div className="floating-card seo-card">
              <span className="search-icon" />
              <p>SEO Optimization</p>
              <div className="line-chart">
                <span />
                <span />
                <span />
              </div>
            </div>
            <div className="floating-card analytics-card">
              <p>Growth Analytics</p>
              <strong>+120%</strong>
              <span>Growth</span>
              <div className="analytics-bars">
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="laptop">
              <div className="laptop-screen">
                <div className="screen-nav">
                  <strong> </strong>
                  <span>Home</span>
                  <span>About</span>
                  <span>Services</span>
                  <span>Contact</span>
                </div>
                <div className="screen-copy">
                  <h2>We build digital experiences that <span>convert</span></h2>
                  <p>Strategy. Design. Development. Marketing.</p>
                  <button type="button">Get Started</button>
                </div>
                <div className="purple-wave" />
              </div>
              <div className="laptop-base" />
            </div>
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
            <article className="card">
              <img
                src="https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=800"
                alt="SEO Optimization"
              />
              <h3>SEO & Analytics</h3>
              <p>
                Rank higher on search engines and drive organic traffic to your
                website with our proven SEO strategies and data-driven analytics.
              </p>
            </article>
            <article className="card">
              <img
                src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800"
                alt="Social Media Management"
              />
              <h3>Social Media Management</h3>
              <p>
                Engage your audience and build a loyal community with our
                comprehensive social media management and content creation.
              </p>
            </article>
            <article className="card">
              <img
                src="https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=800"
                alt="Brand Strategy"
              />
              <h3>Brand Strategy</h3>
              <p>
                Develop a strong, cohesive brand identity that resonates with your
                target audience and sets you apart from the competition.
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
              <p style={{ marginTop: "15px" }}>
                We believe in turning your vision into a digital reality. With a passion
                for creativity and innovation, our team ensures every project is handled
                with utmost dedication. Whether you're a startup looking for a strong
                launch or an established brand aiming to scale, we have the right tools
                and expertise to make it happen.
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
