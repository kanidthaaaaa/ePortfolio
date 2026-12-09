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
    <nav className="relative z-50 mx-auto mb-12 flex w-fit max-w-[calc(100vw-24px)] items-center gap-1 rounded-full border border-white/80 bg-white/80 p-1.5 shadow-sm backdrop-blur-xl">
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
  );
}
