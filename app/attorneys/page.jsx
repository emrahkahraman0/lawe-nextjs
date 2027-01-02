import Link from 'next/link';
import PageBanner from '@/components/PageBanner';

const attorneys = [
  { slug: 'ahmet-yilmaz', name: 'Av. Ahmet Yilmaz', role: 'Kurucu Ortak' },
  { slug: 'zeynep-kaya', name: 'Av. Zeynep Kaya', role: 'Kidemli Avukat' },
  { slug: 'mehmet-demir', name: 'Av. Mehmet Demir', role: 'Ceza Hukuku Uzmani' },
];

export default function AttorneysPage() {
  return (
    <>
      <PageBanner title="Our Attorneys" currentPage="Attorneys" />
      <section className="section-pad bg-light">
        <div className="container grid-3">
          {attorneys.map((a) => (
            <div className="card" key={a.slug}>
              <div className="card-icon"><i className="fa-solid fa-user-tie"></i></div>
              <h3>{a.name}</h3>
              <p>{a.role}</p>
              <Link href={`/attorneys/${a.slug}`} className="card-link">
                Profili Gor <i className="fa-solid fa-arrow-right"></i>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
