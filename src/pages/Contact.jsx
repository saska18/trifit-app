import "../styles/contact.css";
import contactImg from "../assets/volleyball.jpg"; // stavi ovde tvoju sliku

function Contact() {
  return (
    <div className="contact-page">
      <div className="contact-container">

        {/* LEVA STRANA */}
        <div className="contact-left">
          <h1>CONTACT US</h1>

          <input type="text" placeholder="Enter first name" />
          <input type="text" placeholder="Enter last name" />
          <input type="email" placeholder="Enter email adress" />
          <textarea placeholder="Type something"></textarea>

          <button className="submit-btn">Submit</button>

          <div className="contact-info">
            <p><strong>Contact</strong><br />ss@gmail.com</p>
            <p><strong>Based in</strong><br />Belgrade, Serbia</p>

            <div className="socials">
              <span>📸</span>
              <span>📘</span>
              <span>🎵</span>
            </div>
          </div>
        </div>

        {/* DESNA STRANA */}
        <div className="contact-right">
          <img src={contactImg} alt="Sport" />
        </div>

      </div>
    </div>
  );
}

export default Contact;

