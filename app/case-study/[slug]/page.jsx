import PageBanner from '@/components/PageBanner';

export default async function SingleCaseStudyPage({ params }) {
  const { slug } = await params;
  const title = slug.replace(/-/g, ' ').toUpperCase();

  return (
    <>
      <PageBanner title={title} currentPage="Single Case Study" />
      <section className="section-pad">
        <div className="container card">
          <h2>Dava Ozeti: {title}</h2>
          <p>Dava sureci, uygulanan hukuki strateji ve elde edilen basari detayi burada yer alir.</p>
        </div>
      </section>
    </>
  );
}
