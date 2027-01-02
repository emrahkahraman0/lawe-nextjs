import PageBanner from '@/components/PageBanner';

export default async function SinglePracticeAreaPage({ params }) {
  const { slug } = await params;
  const title = slug.replace(/-/g, ' ').toUpperCase();

  return (
    <>
      <PageBanner title={title} currentPage="Single Practice Area" />
      <section className="section-pad">
        <div className="container card">
          <h2>{title}</h2>
          <p>Bu uzmanlik alani kapsamindaki tum danismanlik ve dava hizmetlerimizin detaylari.</p>
        </div>
      </section>
    </>
  );
}
