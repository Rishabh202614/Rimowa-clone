import React from "react";

const Footer = ({ minimal = false }) => {
  if (minimal) {
    return (
      <footer className="footer footer-minimal">
        <div className="footer-inner">
          <section className="footer-bottom">
            <div>
              <p className="footer-eyebrow">Region</p>
              <p>Global / English</p>
            </div>
            <div className="footer-mark">LC</div>
            <div>
              <p>© 2026 LuxeCarry. All rights reserved.</p>
            </div>
          </section>
        </div>
      </footer>
    );
  }

  return (
    <footer className="footer">
      <div className="footer-inner">
        <section className="footer-trust">
          <div className="trust-item">
            <span className="trust-icon">D</span>
            <div>
              <p className="trust-title">Designed with care</p>
              <p className="trust-copy">Every item is quality tested.</p>
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-icon">G</span>
            <div>
              <p className="trust-title">Lifetime guarantee</p>
              <p className="trust-copy">Repairs on functional damage.</p>
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-icon">C</span>
            <div>
              <p className="trust-title">Client service</p>
              <p className="trust-copy">A dedicated team at your service.</p>
            </div>
          </div>
        </section>

        <section className="footer-help">
          <div>
            <p className="footer-eyebrow">Can we help?</p>
            <h3>Please get in touch by phone or email</h3>
          </div>
          <div className="footer-contact">
            <a href="tel:+0000000000">+00 0000 0000</a>
            <a href="mailto:support@luxecarry.com">Client Service</a>
          </div>
        </section>

        <section className="footer-news">
          <div>
            <p className="footer-eyebrow">Email sign up</p>
            <h4>Sign up to hear about new collections and special events.</h4>
            <div className="newsletter-form">
              <input
                type="email"
                placeholder="Email address"
                aria-label="Email address"
              />
              <button type="button">Subscribe</button>
            </div>
          </div>
          <div className="store-card">
            <div className="store-image" aria-hidden="true" />
            <div>
              <p className="store-title">Visit a nearby store</p>
              <p className="store-copy">City Center Boutique</p>
              <p className="store-copy">123 Premium Avenue, Metro</p>
              <a className="text-link" href="/products">
                Find another store
              </a>
            </div>
          </div>
        </section>

        <section className="footer-links">
          <div>
            <p className="footer-eyebrow">About</p>
            <a href="/">Our story</a>
            <a href="/products">All products</a>
            <a href="/">Sustainability</a>
            <a href="/">Careers</a>
            <a href="/">News</a>
          </div>
          <div>
            <p className="footer-eyebrow">Support</p>
            <a href="/">Client Service</a>
            <a href="/">FAQ</a>
            <a href="/login">Create an account</a>
          </div>
          <div>
            <p className="footer-eyebrow">Services</p>
            <a href="/">Store locator</a>
            <a href="/">Register your case</a>
            <a href="/">Warranty</a>
          </div>
          <div>
            <p className="footer-eyebrow">Legal</p>
            <a href="/">Privacy policy</a>
            <a href="/">Terms & conditions</a>
            <a href="/">Return policy</a>
            <a href="/">Cookie policy</a>
          </div>
          <div>
            <p className="footer-eyebrow">Follow us</p>
            <div className="social-row">
              <span>IG</span>
              <span>YT</span>
              <span>FB</span>
              <span>IN</span>
              <span>X</span>
            </div>
          </div>
        </section>

        <section className="footer-bottom">
          <div>
            <p className="footer-eyebrow">Region</p>
            <p>Global / English</p>
          </div>
          <div className="footer-mark">LC</div>
          <div>
            <p>© 2026 LuxeCarry. All rights reserved.</p>
          </div>
        </section>
      </div>
    </footer>
  );
};

export default Footer;
