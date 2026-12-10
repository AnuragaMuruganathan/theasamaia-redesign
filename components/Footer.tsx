import { NAV } from "@/lib/site";

export default function Footer() {
  return (
    <footer data-site-footer className="bg-night text-cream">
      <div className="flex flex-col gap-4 px-[var(--gutter)] py-6 lg:flex-row lg:items-center lg:justify-between lg:py-0 lg:h-[88px]">
        <p className="text-[14px] text-cream/70">© 2026 <span translate="no">The Asa Maia</span>. Uluwatu, Bali.</p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="link-draw inline-block py-[10px] text-[length:var(--nav-size)] text-cream/90 hover:text-copper-light">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
