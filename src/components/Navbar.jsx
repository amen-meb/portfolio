export default function Navbar({ name, links }) {
  return (
    <header className="navbar">
      <div className="logo">{name}</div>
      <nav>
        <ul className="nav-links">
          {links.map((link) => (
            <li key={link.id}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
