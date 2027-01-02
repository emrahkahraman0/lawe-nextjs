import Link from 'next/link';

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="logo">
          LAWE<span>.</span>
        </Link>
        <nav className="nav-menu">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/history">History</Link>
          <Link href="/practice-areas">Practice Areas</Link>
          <Link href="/attorneys">Attorneys</Link>
          <Link href="/case-study">Case Study</Link>
          <Link href="/faqs">FAQs</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <Link href="/contact" className="btn btn-primary">
          Free Consultation
        </Link>
      </div>
    </header>
  );
}
