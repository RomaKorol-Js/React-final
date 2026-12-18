import { Link, NavLink, Outlet } from "react-router";

export default function RootLayout() {
  return (
    <div className="site">
      <header className="site-header">
        <Link className="site-brand" to="/">
          Main
        </Link>
        <nav aria-label="Main navigation">
          <ul className="site-nav">
            <li>
              <ul className="site-nav-group">
                <li>
                  <NavLink to="/classes">Classes</NavLink>
                </li>
                <li>
                  <NavLink to="/equipment">Equipment</NavLink>
                </li>
                <li>
                  <NavLink to="/monsters">Monsters</NavLink>
                </li>
                <li>
                  <NavLink to="/spells">Spells</NavLink>
                </li>
              </ul>
            </li>
            <li>
              <NavLink to="/Auth">AuthPage</NavLink>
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
