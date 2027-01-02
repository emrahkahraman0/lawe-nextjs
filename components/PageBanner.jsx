import Link from 'next/link';

export default function PageBanner({ title, currentPage }) {
  return (
    <section className="page-banner">
      <div className="container">
        <h1>{title}</h1>
        <div className="breadcrumb">
          <Link href="/">Home</Link> / <span>{currentPage}</span>
        </div>
      </div>
    </section>
  );
}
