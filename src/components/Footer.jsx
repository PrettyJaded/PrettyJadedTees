import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">◈ ThreadLab</span>
          <p className="footer__tagline">Shirts for the Hands That Heal.</p>
          <p className="footer__copy">
            &copy; {new Date().getFullYear()} ThreadLab. All rights reserved.
          </p>
        </div>

        <div className="footer__links">
          <div className="footer__col">
            <h4 className="footer__heading">Shop</h4>
            <a href="/">All Designs</a>
            <a href="/">Limited Runs</a>
            <a href="/">New Drops</a>
          </div>
          <div className="footer__col">
            <h4 className="footer__heading">Support</h4>
            <a href="/">Size Guide</a>
            <a href="/">Shipping &amp; Returns</a>
            <a href="/">FAQ</a>
          </div>
          <div className="footer__col">
            <h4 className="footer__heading">Company</h4>
            <a href="/">About</a>
            <a href="/">Careers</a>
            <a href="/">Contact</a>
          </div>
        </div>
      </div>

      <div className="container footer__bottom">
        <p className="footer__delivery">
          <strong>Fast Delivery</strong> — Orders ship within 1–2 business days. Free
          shipping on orders over $50.
        </p>
        <p className="footer__returns">
          <strong>Easy Returns</strong> — Not happy? Return within 30 days for a full
          refund. No questions asked.
        </p>
        <p className="footer__niche" style={{ gridColumn: "1 / -1", textAlign: "center", fontSize: "0.8rem", color: "rgba(245,245,245,0.5)", borderTop: "1px solid rgba(245,245,245,0.08)", paddingTop: "1rem", marginTop: "0.5rem" }}>
          Proudly designing quote tees for massage therapists, bodyworkers, and the hands that heal.
        </p>
      </div>
    </footer>
  );
}