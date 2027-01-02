import Link from 'next/link';

export default function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <span className="subtitle">Guvenilir Hukuki Cozumler</span>
            <h1>Haklarinizi Kararlilik ve Uzmanlikla Savunuyoruz</h1>
            <p>
              25 yili askin deneyimimizle bireysel ve kurumsal muvekkillerimize en yuksek standartlarda hukuki danismanlik ve temsil hizmeti sunuyoruz.
            </p>
            <div className="hero-actions">
              <Link href="/contact" className="btn btn-primary">Danismanlik Al</Link>
              <Link href="/practice-areas" className="btn btn-outline">Uzmanlik Alanlari</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-light">
        <div className="container">
          <div className="section-header">
            <span className="subtitle">Neler Yapiyoruz?</span>
            <h2>Uzmanlik Alanlarimiz</h2>
          </div>
          <div className="grid-3">
            <div className="card">
              <div className="card-icon"><i className="fa-solid fa-scale-balanced"></i></div>
              <h3>Corporate Law</h3>
              <p>Sirket birlesmeleri, sozlesme yonetimi ve ticari uyusmazliklarda tam destek.</p>
              <Link href="/practice-areas/corporate-law" className="card-link">
                Detayli Incele <i className="fa-solid fa-arrow-right"></i>
              </Link>
            </div>
            <div className="card">
              <div className="card-icon"><i className="fa-solid fa-gavel"></i></div>
              <h3>Criminal Defense</h3>
              <p>Sorusturma ve kovusturma asamalarinda stratejik ceza savunma hizmetleri.</p>
              <Link href="/practice-areas/criminal-defense" className="card-link">
                Detayli Incele <i className="fa-solid fa-arrow-right"></i>
              </Link>
            </div>
            <div className="card">
              <div className="card-icon"><i className="fa-solid fa-users"></i></div>
              <h3>Family Law</h3>
              <p>Aile hukuku, miras ve velayet sureclerinde hassas ve cozum odakli yaklasim.</p>
              <Link href="/practice-areas/family-law" className="card-link">
                Detayli Incele <i className="fa-solid fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
