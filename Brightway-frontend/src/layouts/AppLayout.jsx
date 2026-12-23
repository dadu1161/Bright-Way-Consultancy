import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { Button, LinkButton, Logo } from "../ui";

const PUBLIC_LINKS = [
  { to: "/programs", label: "Programs" },
  { to: "/#how", label: "How it works" },
  { to: "/#services", label: "Services" },
  { to: "/request-call", label: "Request a call" },
];

const PORTAL_LINKS = [
  { to: "/dashboard", label: "My applications" },
  { to: "/apply", label: "New application" },
  { to: "/programs", label: "Programs" },
  { to: "/request-call", label: "Request a call" },
];

const linkClass = ({ isActive }) =>
  `rounded-md px-3 py-2.5 text-[15px] font-medium transition ${isActive ? "bg-sand text-ink" : "text-muted hover:bg-sand hover:text-ink"}`;

function NavItem({ to, className, onClick, children }) {
  // Hash links (home sections) are plain anchors; page links use the router.
  if (to.includes("#")) return <a href={to} className={className} onClick={onClick}>{children}</a>;
  return <Link to={to} className={className} onClick={onClick}>{children}</Link>;
}

function Header() {
  const { isSignedIn, signOut } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleSignOut = () => {
    signOut();
    setOpen(false);
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <Link to="/" aria-label="BrightWay home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {PUBLIC_LINKS.map((l) => (
            <NavItem key={l.to} to={l.to} className="rounded-md px-3 py-2.5 text-[15px] font-medium text-muted hover:bg-sand hover:text-ink">
              {l.label}
            </NavItem>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {isSignedIn ? (
            <>
              <LinkButton to="/dashboard" variant="outline">My portal</LinkButton>
              <Button variant="ghost" onClick={handleSignOut}>Sign out</Button>
            </>
          ) : (
            <>
              <LinkButton to="/login" variant="ghost">Sign in</LinkButton>
              <LinkButton to="/register">Apply now</LinkButton>
            </>
          )}
        </div>

        <button
          type="button"
          className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-line md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="text-xl leading-none">{open ? "×" : "≡"}</span>
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-paper px-5 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {PUBLIC_LINKS.map((l) => (
              <NavItem key={l.to} to={l.to} onClick={() => setOpen(false)} className="rounded-md px-3 py-3 text-[16px] font-medium hover:bg-sand">
                {l.label}
              </NavItem>
            ))}
          </nav>
          <div className="mt-3 flex flex-col gap-2">
            {isSignedIn ? (
              <>
                <LinkButton to="/dashboard" variant="outline" onClick={() => setOpen(false)}>My portal</LinkButton>
                <Button variant="ghost" onClick={handleSignOut}>Sign out</Button>
              </>
            ) : (
              <>
                <LinkButton to="/login" variant="outline" onClick={() => setOpen(false)}>Sign in</LinkButton>
                <LinkButton to="/register" onClick={() => setOpen(false)}>Apply now</LinkButton>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm text-muted md:px-8">
        <p>BrightWay Consultancy is a demonstration project. Please do not submit real personal documents.</p>
        <Link to="/legal" className="font-medium text-ink underline underline-offset-4">Terms &amp; Privacy</Link>
      </div>
    </footer>
  );
}

// One layout for the whole app. With `portal`, a sidebar appears next to the page.
export default function AppLayout({ portal = false }) {
  const { isSignedIn } = useAuth();
  const showSidebar = portal && isSignedIn;
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-amber focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Header />
      <div className={`mx-auto w-full flex-1 ${portal ? "max-w-6xl px-5 py-8 md:px-8 md:py-10" : ""} ${showSidebar ? "gap-10 md:flex" : ""}`}>
        {showSidebar && (
          <aside className="mb-6 md:mb-0 md:w-56 md:shrink-0">
            <nav aria-label="Portal" className="flex gap-1 overflow-x-auto md:flex-col">
              {PORTAL_LINKS.map((l) => (
                <NavLink key={l.to} to={l.to} className={linkClass} end>
                  <span className="whitespace-nowrap">{l.label}</span>
                </NavLink>
              ))}
            </nav>
          </aside>
        )}
        <main id="main" className={showSidebar ? "min-w-0 flex-1" : ""}>
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}
