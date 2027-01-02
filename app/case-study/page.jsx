import Link from 'next/link';
import PageBanner from '@/components/PageBanner';

const cases = [
  { slug: 'international-merger', title: 'Uluslararasi Sirket Birlesmesi', category: 'Corporate Law' },
  { slug: 'real-estate-dispute', title: 'Ticari Gayrimenkul Uyusmazligi', category: 'Real Estate' },
  { slug: 'ip-protection', title: 'Marka Ihlali ve Tazminat', category: 'IP Law' },
];

export default function CaseStudyPage() {
  return (
    <>
      <PageBanner title="Case Studies" currentPage="Case Study" />
      <section className="section-pad bg-light">
        <div className="container grid-3">
          {cases.map((c) => (
            <div className="card" key={c.slug}>
              <p style={{ color: '#b68c5a', fontWeight: 600 }}>{c.category}</p>
              <h3>{c.title}</h3>
              <Link href={`/case-study/${c.slug}`} className="card-link">
                Vakayi Incele <i className="fa-solid fa-arrow-right"></i>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
