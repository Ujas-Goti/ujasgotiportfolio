import React, { useState } from "react";

const links = [
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "workshops", label: "Workshops" },
  { id: "leadership", label: "Leadership" },
  { id: "education", label: "Education" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <nav className="site-nav">
      <div className="max-w-5xl mx-auto px-5 h-16 flex items-center justify-between">
        <button onClick={() => go("top")} className="display text-xl text-left">
          Ujas Goti
        </button>
        <div className="hidden sm:flex items-center gap-6">
          {links.map((link) => (
            <button key={link.id} onClick={() => go(link.id)} className="nav-link">
              {link.label}
            </button>
          ))}
          <a className="btn btn-primary !py-2 !px-4 !text-sm" href="mailto:ujaskgoti@gmail.com">
            Email
          </a>
        </div>
        <button className="sm:hidden text-xl" onClick={() => setOpen((v) => !v)} aria-label="Menu">
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <div className="sm:hidden border-t border-[var(--line)] px-5 py-4 flex flex-col gap-3">
          {links.map((link) => (
            <button key={link.id} onClick={() => go(link.id)} className="nav-link text-left text-lg">
              {link.label}
            </button>
          ))}
          <a className="btn btn-primary" href="mailto:ujaskgoti@gmail.com">
            Email
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
