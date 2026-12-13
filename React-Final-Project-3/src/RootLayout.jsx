import { Link, NavLink, Outlet } from "react-router";

export default function RootLayout() {
  return (
    <div className="site">
      <header className="site-header">
        <Link className="Main site-nav" to="/">
          Main
        </Link>
        <nav aria-label="Main navigation" className="site-nav-wrapper">
          <ul className="site-nav">
            <li>
              <NavLink to="/">Main</NavLink>
            </li>
            <li>
              <NavLink to="/Categories">Categories</NavLink>
            </li>
            <li>
              <NavLink to="/info">info</NavLink>
            </li>
          </ul>
        </nav>
      </header>
      <main className="page">
        <Outlet />
      </main>
    </div>
  );
}
