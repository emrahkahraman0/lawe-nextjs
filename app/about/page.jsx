import PageBanner from '@/components/PageBanner';

export default function AboutPage() {
  return (
    <>
      <PageBanner title="About Us" currentPage="About" />
      <section className="section-pad">
        <div className="container grid-2">
          <div>
            <h2>Lawe Hukuk Burosu</h2>
            <p style={{ marginTop: '16px', color: '#6c7582' }}>
              Muvekkillerimizin haklarini korumak ve karmasik hukuki surecleri seffaf bir sekilde yonetmek icin buradayiz. Her dosya, uzman ekibimiz tarafindan titizlikle incelenir.
            </p>
          </div>
          <div className="card">
            <h3>Misyonumuz</h3>
            <p>Etik degerlerden odun vermeden hizli, dogru ve kalici hukuki sonuclar uretmek.</p>
          </div>
        </div>
      </section>
    </>
  );
}
