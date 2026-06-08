import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Droplets, Phone, Menu, X } from "lucide-react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/service-areas", label: "Service Areas" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-border">
      <div className="container-page flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-primary text-white">
            <Droplets className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-semibold text-primary-deep">Myers Pump Testing</span>
        </Link>
        <nav className="hidden md:flex items-center gap-7">
          {nav.map(n => (
            <NavLink key={n.to} to={n.to} end
              className={({isActive}) => `text-sm font-medium ${isActive ? "text-primary" : "text-foreground/70 hover:text-primary"}`}>
              {n.label}
            </NavLink>
          ))}
          <a href="tel:+12097777171" className="btn-cta !py-2 !px-4 text-sm">
            <Phone className="h-4 w-4" /> (209) 777-7171
          </a>
        </nav>
        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-white">
          <div className="container-page py-4 flex flex-col gap-3">
            {nav.map(n => (
              <NavLink key={n.to} to={n.to} end onClick={() => setOpen(false)}
                className="text-sm font-medium py-1">
                {n.label}
              </NavLink>
            ))}
            <a href="tel:+12097777171" className="btn-cta mt-2">
              <Phone className="h-4 w-4" /> Call (209) 777-7171
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
