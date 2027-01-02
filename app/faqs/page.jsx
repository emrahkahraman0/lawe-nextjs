import PageBanner from '@/components/PageBanner';
import FaqAccordion from '@/components/FaqAccordion';

export default function FaqsPage() {
  return (
    <>
      <PageBanner title="FAQs" currentPage="FAQs" />
      <section className="section-pad bg-light">
        <div className="container">
          <FaqAccordion />
        </div>
      </section>
    </>
  );
}
