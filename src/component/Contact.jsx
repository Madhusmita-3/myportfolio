import React from "react";
const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <h2 className="contact-title">
        Get In <span>Touch</span>
      </h2>

      <div className="contact-container">
        <div className="contact-left">
          <h3>
            Contact Me <span>📞</span>
          </h3>
          <p>
            Click to connect <span>👆</span>
          </p>
        </div>

        <form className="contact-form">
          <div className="row">
            <input type="text" placeholder="Enter Name" />
            <input type="tel" placeholder="Phone Number" />
          </div>

          <input type="email" placeholder="Enter Email" />

          <textarea placeholder="Enter Message"></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  )
}

export default Contact;
