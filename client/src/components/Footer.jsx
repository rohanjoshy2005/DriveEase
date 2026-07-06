import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <h2>DriveEase</h2>

        <p>
          Premium car rental platform providing safe,
          affordable and comfortable journeys.
        </p>

        <hr />

        <p>
          © {new Date().getFullYear()} DriveEase. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;