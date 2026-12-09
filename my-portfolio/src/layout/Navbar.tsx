import { Link } from "react-router-dom";

const navigation = [
  { label: "Home", href: "/#home" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "About", href: "/#about" },
];

export default function Navbar() {
  return (
    <nav className="relative z-50 mx-auto mb-10 flex w-fit max-w-full items-center gap-0.5 overflow-x-auto rounded-full border border-white/80 bg-white/80 p-1 shadow-sm backdrop-blur-xl [scrollbar-width:none] sm:mb-12 sm:gap-1 sm:p-1.5 [&::-webkit-scrollbar]:hidden">
      {navigation.map((item) => (
        <Link
          key={item.label}
          to={item.href}
          className="shrink-0 rounded-full px-2.5 py-2 text-xs font-medium text-[#777b83] transition-all hover:bg-[#f0efed] hover:text-[#1d2630] sm:px-3 sm:py-2.5 sm:text-sm"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
