import Link from 'next/link';
import PageBanner from '@/components/PageBanner';

const areas = [
  { slug: 'corporate-law', title: 'Corporate Law', icon: 'fa-scale-balanced' },
  { slug: 'criminal-defense', title: 'Criminal Defense', icon: 'fa-gavel' },
  { slug: 'family-law', title: 'Family Law', icon: 'fa-users' },
];

export default function PracticeAreasPage() {
  return (
    <>
      <PageBanner title="Practice Areas" currentPage="Practice Areas" />
      <section className="section-pad bg-light">
        <div className="container grid-3">
          {areas.map((area) => (
            <div className="card" key={area.slug}>
              <div className="card-icon"><i className={`fa-solid ${area.icon}`}></i></div>
              <h3>{area.title}</h3>
              <p>Alaninda uzman ekibimizle kapsamli hukuki destek sagliyoruz.</p>
              <Link href={`/practice-areas/${area.slug}`} className="card-link">
                Detaylar <i className="fa-solid fa-arrow-right"></i>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
