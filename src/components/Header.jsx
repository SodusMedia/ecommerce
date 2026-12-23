


export default function Header({ cartCount = 0 }) {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="SM Collection home">S<span>&</span>M Collection</a>
      <nav aria-label="Main navigation">
        <a href="#shop">Shop</a><a href="#about">About</a>
      </nav>
      <a className="cart-link" href="#shop">Cart <span>({cartCount})</span></a>
    </header>
  );
}