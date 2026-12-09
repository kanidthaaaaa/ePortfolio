import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navigation = [
  { label: "Home", href: "/#home" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "About", href: "/#about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      {/* Desktop navigation */}
      <nav className="relative z-50 mx-auto mb-12 hidden w-fit max-w-[calc(100vw-24px)] items-center gap-1 rounded-full border border-white/80 bg-white/80 p-1.5 shadow-sm backdrop-blur-xl md:flex">
        {navigation.map((item) => (
          <Link
            key={item.label}
            to={item.href}
            className="shrink-0 rounded-full px-3 py-2.5 text-sm font-medium text-[#777b83] transition-all hover:bg-[#f0efed] hover:text-[#1d2630]"
          >
            {item.label}
          </Link>
        ))}

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="shrink-0 rounded-full bg-[#202b38] px-4 py-2.5 text-sm font-medium !text-white transition-all hover:bg-[#34495c]"
        >
          Resume ↗
        </a>
      </nav>

      {/* Mobile navigation */}
      <nav className="relative z-50 mb-10 md:hidden">
        <div className="flex items-center justify-between rounded-full border border-white/80 bg-white/80 py-1.5 pl-4 pr-1.5 shadow-sm backdrop-blur-xl">
          <Link
            to="/#home"
            onClick={close}
            className="text-sm font-semibold text-[#20252d]"
          >
            SR
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#20252d] transition-colors hover:bg-[#f0efed]"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {open && (
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-full mt-2 flex flex-col gap-1 rounded-2xl border border-white/80 bg-white/90 p-2 shadow-sm backdrop-blur-xl"
          >
            {navigation.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                onClick={close}
                className="rounded-xl px-4 py-3 text-sm font-medium text-[#777b83] transition-all hover:bg-[#f0efed] hover:text-[#1d2630]"
              >
                {item.label}
              </Link>
            ))}

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              onClick={close}
              className="mt-1 rounded-xl bg-[#202b38] px-4 py-3 text-center text-sm font-medium !text-white transition-all hover:bg-[#34495c]"
            >
              Resume ↗
            </a>
          </div>
        )}
      </nav>
    </>
  );
}
