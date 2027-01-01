import { useEffect, useState } from "react";
import ThemeToggle from "../../ui/ThemeToggle";
import Button from "../../ui/Button";

const navItems = [
  { name: "Work", href: "/#projects" },
  { name: "Clients", href: "/#testimonials" },
  { name: "Experience", href: "/#experience" },
  { name: "Services", href: "/#services" },
  { name: "About", href: "/#profile" },
];

const NavBar = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-surface/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[75rem] items-center justify-between px-6 sm:px-10">
        <a href="/#introduction" className="py-2 font-display text-lg font-semibold tracking-[-0.02em]">
          Ahmed Sohail
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a key={item.name} href={item.href} className="nav-link">
              {item.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <Button as="a" href="/#contact" className="btn-sm max-sm:hidden">
            Contact me
          </Button>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex -mr-2 h-11 w-11 items-center justify-center lg:hidden"
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Main"
          className="absolute inset-x-0 top-full border-y border-line bg-surface px-6 pb-6 pt-2 sm:px-10 lg:hidden"
        >
          {[...navItems, { name: "Contact", href: "/#contact" }].map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-3 font-display text-2xl font-medium"
            >
              {item.name}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default NavBar;
