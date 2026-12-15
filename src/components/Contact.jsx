// src/components/Contact.jsx
export default function Contact({ addReveal }) {
  return (
    <section id="contact" className="section" ref={addReveal}>
      <div className="wrap">
        <span className="eyebrow">Contact</span>
        <h2 className="section-title">Let's talk</h2>
        <div className="contact-box">
          <p className="lead">
            This is a front-end demo portfolio. No email, phone number or pricing has been invented here.
            Replace the contact method with your real details before publishing.
          </p>
          <div className="disclaimer">
            <strong>Demo disclaimer:</strong> This page is a front-end demo. All contact details, prices and
            testimonials are intentionally omitted to avoid inventing information. Add your real contact channels
            in the HTML.
          </div>
          <div className="hero-actions">
            <a className="btn btn-primary magnetic" href="#hero">Back to top</a>
            <a className="btn btn-ghost magnetic" href="#gaming">See Gaming</a>
          </div>
        </div>
      </div>
    </section>
  );
}