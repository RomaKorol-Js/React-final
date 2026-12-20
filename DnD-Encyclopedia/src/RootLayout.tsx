import { useEffect } from "react";
import { NavLink, Outlet } from "react-router";
import { useAuth } from "./Auth/hooks/useAuth";

export default function RootLayout() {
  const { fetchUserData, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    void fetchUserData();
  }, []);

  return (
    <div className="site">
      <header className="site-header">
        <nav aria-label="Main navigation" className="site-main-nav">
          <ul className="site-nav">
            <li>
              <ul className="site-nav-group">
                <li>
                  <NavLink aria-label="List with classes" to="/classes">
                    Classes
                  </NavLink>
                </li>
                <li>
                  <NavLink aria-label="List with equipment" to="/equipment">
                    Equipment
                  </NavLink>
                </li>
                <li>
                  <NavLink aria-label="List with monsters" to="/monster">
                    Monsters
                  </NavLink>
                </li>
                <li>
                  <NavLink aria-label="List with spells" to="/spells">
                    Spells
                  </NavLink>
                </li>
              </ul>
            </li>
            <li>
              {isAuthenticated ? (
                <button
                  aria-label="Logout"
                  type="button"
                  onClick={() => void logout()}
                >
                  Logout
                </button>
              ) : (
                <NavLink aria-label="Login" to="/auth">
                  Login
                </NavLink>
              )}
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
