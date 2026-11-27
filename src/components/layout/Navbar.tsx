import Link from "next/link";
import { MobileMenu, type NavLink } from "@/components/layout/MobileMenu";

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Research", href: "/research" },
  { label: "Publications", href: "/publications" },
  { label: "Projects", href: "/projects" },
  { label: "News", href: "/news" },
  { label: "Notes", href: "/notes" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  return (
    <header className="interior-nav">
      <div className="interior-nav-inner">
        <Link href="/" className="interior-brand" aria-label="Thinh Nguyen home">
          <span aria-hidden="true" /> THINH NGUYEN (LUCAZ)
        </Link>
        <nav className="interior-nav-links" aria-label="Primary navigation">
          {navLinks.filter((link) => link.href !== "/").map((link) => (
            <Link key={link.href} href={link.href}>{link.label}</Link>
          ))}
        </nav>
        <MobileMenu links={navLinks} />
      </div>
    </header>
  );
}
