import PageBanner from '@/components/PageBanner';

export default async function SingleAttorneyPage({ params }) {
  const { slug } = await params;
  const formattedName = slug.replace(/-/g, ' ').toUpperCase();

  return (
    <>
      <PageBanner title={formattedName} currentPage="Single Attorney" />
      <section className="section-pad">
        <div className="container card">
          <h2>{formattedName}</h2>
          <p>
            Bu sayfa secilen avukatin ozgecmisini, egitim bilgilerini, uzmanlik alanlarini ve iletisim kanallarini icerir.
          </p>
        </div>
      </section>
    </>
  );
}
