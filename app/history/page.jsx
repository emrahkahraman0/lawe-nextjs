import PageBanner from '@/components/PageBanner';

export default function HistoryPage() {
  const milestones = [
    { year: '2001', title: 'Kurulus', desc: 'Lawe Hukuk Burosu Istanbul merkezli olarak kuruldu.' },
    { year: '2012', title: 'Uluslararasi Ag', desc: 'Avrupa ve Orta Dogudaki partner burolarla is birlikleri basladi.' },
    { year: '2024', title: 'Dijital Hukuk Departmani', desc: 'Bilisim ve veri koruma alaninda ozel ekip olusturuldu.' },
  ];

  return (
    <>
      <PageBanner title="Our History" currentPage="History" />
      <section className="section-pad">
        <div className="container">
          <div className="timeline">
            {milestones.map((m, i) => (
              <div className="timeline-item" key={i}>
                <div className="year">{m.year}</div>
                <h3>{m.title}</h3>
                <p>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
