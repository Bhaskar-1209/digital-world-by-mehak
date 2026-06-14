import { SiteHeader, SiteFooter } from "../components/SiteShell";
import { ContactForm } from "../components/ContactForm";

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="contact-page">
        <section className="contact-hero page-hero">
          <div className="hero-content">
            <h1>
              Contact <span>Us</span>
            </h1>
            <p className="hero-copy">
              Have a project in mind? Let’s connect and create something amazing
              together.
            </p>
          </div>
        </section>

        <section className="contact-section section-block contact-layout">
          <div className="contact-info">
            <h2>Get in Touch</h2>
            <p>
              Email: mehaksaini1343@gmail.com
            </p>
            <p>
              Phone: +91 8950572345
            </p>
            <p>
              Location: India
            </p>
            <p>
              We are always ready to help you grow your business with our
              digital services. Feel free to reach out anytime.
            </p>
          </div>

          <div className="contact-form">
            <ContactForm source="Contact Page" />
          </div>
        </section>

        <section className="extra-section extra">
          <h2>Let’s Build Something Great</h2>
          <p>
            Whether you need a website, marketing strategy, or creative design,
            DigitalWorldByMehak is here to turn your ideas into reality.
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
