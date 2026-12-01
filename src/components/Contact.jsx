import { ArrowUpRight } from "lucide-react";

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="container contact-inner">
        <div>
          <p className="eyebrow">Have something in mind?</p>
          <h2>Let's make<br />it matter.</h2>
        </div>
        <a
          className="button contact-button"
          href="mailto:sanya@cultreboat.com?subject=Let's%20start%20a%20project"
        >
          Start a conversation <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  );
}