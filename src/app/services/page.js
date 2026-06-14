import { SiteHeader, SiteFooter } from "../components/SiteShell";

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main className="content-wrapper">
        <section className="page-hero">
          <div className="hero-content">
            <p className="eyebrow">Services</p>
            <h1>
              Our <span>Services</span>
            </h1>
            <p className="hero-copy">
              We provide high-quality digital solutions to help your business
              grow, build brand identity, and connect with your audience
              effectively.
            </p>
          </div>
        </section>

        <section className="section-block">
          <div className="services-grid">
            <article className="card">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800"
                alt="Digital Marketing"
              />
              <h3>Digital Marketing</h3>
              <p>SEO, social media marketing, and ads to boost your online growth.</p>
            </article>
            <article className="card">
              <img
                src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800"
                alt="Creative Designing"
              />
              <h3>Creative Designing</h3>
              <p>Professional logos, posters, banners, and branding materials.</p>
            </article>
            <article className="card">
              <img
                src="https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=800"
                alt="Digital Gifts"
              />
              <h3>Digital Gifts</h3>
              <p>Customized invitations, reels, and digital surprise content.</p>
            </article>
            <article className="card">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800"
                alt="Website Development"
              />
              <h3>Website Development</h3>
              <p>Modern responsive websites to grow your business online.</p>
            </article>
            <article className="card">
              <img
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800"
                alt="Branding"
              />
              <h3>Branding</h3>
              <p>Complete brand identity creation with creative strategy.</p>
            </article>
            <article className="card">
              <img
                src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800"
                alt="Content Creation"
              />
              <h3>Content Creation</h3>
              <p>Engaging content for social media and marketing campaigns.</p>
            </article>
          </div>
        </section>

        <section className="extra-section">
          <h2>Why Choose DigitalWorldByMehak?</h2>
          <p>
            We combine creativity, strategy, and technology to deliver results
            that matter. Our focus is on building long-term relationships and
            helping businesses succeed in the digital world.
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
