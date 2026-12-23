export default function Footer() {
  return (
    <footer className="site-footer">
      <a className="brand" href="#top">S<span>&</span>M Collection</a>
      <p>Thoughtful essentials for everyday living.</p>
      <div className="footer-links">
        <a href="#shop">Shop</a>
        <a href="#about">About</a>
        <a href="info@sodusmedia.com">Contact</a>
      </div>
      <small>© {new Date().getFullYear()} S &amp; M Collection. All rights reserved.</small>
    </footer>
  );
}