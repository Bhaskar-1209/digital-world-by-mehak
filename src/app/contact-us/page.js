import { SiteHeader, SiteFooter } from "../components/SiteShell";

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="content-wrapper">
        <section className="page-hero">
          <div className="hero-content">
            <p className="eyebrow">Contact Us</p>
            <h1>
              Contact <span>Us</span>
            </h1>
            <p className="hero-copy">
              Have a project in mind? Let’s connect and create something amazing
              together.
            </p>
          </div>
        </section>

        <section className="section-block contact-layout">
          <div className="contact-info">
            <h2>Get in Touch</h2>
            <p>
              <strong>Email:</strong> sainimehak073@gmail.com
            </p>
            <p>
              <strong>Phone:</strong> +91 8950572345
            </p>
            <p>
              <strong>Location:</strong> India
            </p>
            <p>
              We are always ready to help you grow your business with our
              digital services. Feel free to reach out anytime.
            </p>
          </div>

          <div className="contact-form">
            <form>
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <textarea rows="5" placeholder="Your Message" required />
              <button type="submit">Send Message</button>
            </form>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
