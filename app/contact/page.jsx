import PageBanner from '@/components/PageBanner';

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Contact Us" currentPage="Contact" />
      <section className="section-pad">
        <div className="container grid-2">
          <div>
            <h2>Bize Ulasin</h2>
            <p style={{ margin: '16px 0', color: '#6c7582' }}>
              Sorulariniz ve danismanlik talepleriniz icin formu doldurabilirsiniz.
            </p>
            <p><i className="fa-solid fa-phone" style={{ color: '#b68c5a' }}></i> +90 (212) 000 00 00</p>
            <p style={{ marginTop: '8px' }}><i className="fa-solid fa-envelope" style={{ color: '#b68c5a' }}></i> info@lawe.com</p>
          </div>
          <form className="contact-form">
            <input type="text" placeholder="Adiniz Soyadiniz" required />
            <input type="email" placeholder="E-posta Adresiniz" required />
            <input type="text" placeholder="Konu" required />
            <textarea rows="5" placeholder="Mesajiniz" required></textarea>
            <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
              Gonder
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
