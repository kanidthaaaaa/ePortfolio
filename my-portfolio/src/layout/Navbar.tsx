import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { profile } from "../data/profile";

const navigation = [
  { label: "Home", href: "/#home" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "About", href: "/#about" },
];

const secondaryLinks = [
  { label: "LinkedIn", href: profile.linkedin, external: true },
  { label: "Email", href: `mailto:${profile.email}`, external: false },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // While the menu is open: close it with Escape and stop the page behind it scrolling
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Desktop navigation */}
      <nav className="relative z-50 mx-auto mb-12 hidden w-fit items-center gap-1 rounded-full border border-white/80 bg-white/80 p-1.5 shadow-sm backdrop-blur-xl md:flex">
        {navigation.map((item) => (
          <Link
            key={item.label}
            to={item.href}
            className="shrink-0 rounded-full px-3 py-2.5 text-sm font-medium text-[#777b83] transition-all hover:bg-[#f0efed] hover:text-[#1d2630]"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Mobile navigation: full-width bar, cancels the page's side/top padding */}
      <nav className="relative z-50 -mx-6 -mt-7 mb-8 sm:-mx-10 md:hidden">
        {/* Top bar */}
        <div
          className={`flex h-16 items-center justify-between px-4 transition-colors ${
            open ? "border-b border-[#eae8e5] bg-white" : "border-b border-transparent"
          }`}
        >
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="-ml-2 flex h-10 w-10 items-center justify-center rounded-full text-[#20252d] transition-colors hover:bg-[#f0efed]"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Menu panel: fills the rest of the screen */}
        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-white px-6 pb-10 pt-6"
            >
              {/* Main links */}
              <div className="flex flex-col">
                {navigation.map((item) => (
                  <Link
                    key={item.label}
                    to={item.href}
                    onClick={close}
                    className="py-2.5 text-[15px] font-semibold text-[#20252d] transition-colors hover:text-[#8b70bd]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              {/* Secondary links, indented with a guide line */}
              <div className="mb-2 mt-2 flex flex-col border-l border-[#eae8e5] pl-5">
                {secondaryLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    {...(item.external
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="py-2 text-[15px] text-[#4a4f57] transition-colors hover:text-[#8b70bd]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              {/* Divider + bottom link */}
              <div className="mt-6 border-t border-[#eae8e5] pt-5">
                <Link
                  to="/#projects"
                  onClick={close}
                  className="text-[15px] font-semibold text-[#20252d] transition-colors hover:text-[#8b70bd]"
                >
                  View my work
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
