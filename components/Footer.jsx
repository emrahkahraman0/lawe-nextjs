import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>LAWE.</h4>
            <p>Adalet ve guven temelleri uzerine kurulu, muvekkillerine stratejik ve sonuc odakli hukuki cozumler sunan hukuk burosu.</p>
          </div>
          <div>
            <h4>Hizli Erisim</h4>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/history">History</Link></li>
              <li><Link href="/attorneys">Attorneys</Link></li>
              <li><Link href="/faqs">FAQs</Link></li>
            </ul>
          </div>
          <div>
            <h4>Uzmanliklar</h4>
            <ul>
              <li><Link href="/practice-areas/corporate-law">Corporate Law</Link></li>
              <li><Link href="/practice-areas/criminal-defense">Criminal Defense</Link></li>
              <li><Link href="/practice-areas/family-law">Family Law</Link></li>
            </ul>
          </div>
          <div>
            <h4>Iletisim</h4>
            <ul>
              <li><i className="fa-solid fa-location-dot"></i> Istanbul, Turkiye</li>
              <li><i className="fa-solid fa-phone"></i> +90 (212) 000 00 00</li>
              <li><i className="fa-solid fa-envelope"></i> info@lawe.com</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          © 2027 Lawe Law Firm. Tum haklari saklidir.
        </div>
      </div>
    </footer>
  );
}
