function Contact() {
  return (
    <div className="contactPage">
      <div className="contactCard">
        <h1>📞 Contact Us</h1>
        <p className="contactText">
          Have questions or need support? We’re here to help!
        </p>

        <input
          type="text"
          placeholder="Your Name"
          className="contactInput"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="contactInput"
        />

        <textarea
          placeholder="Your Message"
          className="contactInput"
          rows="4"
        ></textarea>

        <button className="contactBtn">Send Message</button>

        <p className="contactInfo">
          📧 support@shopsphere.com
        </p>
      </div>
    </div>
  );
}

export default Contact;