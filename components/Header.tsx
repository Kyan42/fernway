import Link from "next/link";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <Link href="/" className="logo">
          Fernway
        </Link>
        <nav className="nav-links">
          <Link href="/">Catalog</Link>
          <Link href="/cart" className="cart-link" data-testid="cart-link">
            Cart
          </Link>
        </nav>
      </div>
    </header>
  );
}
