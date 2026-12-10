import { profile } from "../data/profile";
import SocialLinks from "../components/common/SocialLinks";

export default function Footer() {
  return (
    <footer className="mt-20 grid grid-cols-2 gap-10 border-t border-[#eae8e5] pt-10 sm:grid-cols-[2fr_1fr_1fr] sm:gap-8">
      {/* Profile */}
      <div className="col-span-2 sm:col-span-1">
        <div className="mb-3 flex items-center gap-2">

          <h3 className="text-sm font-medium">
            {profile.name}
          </h3>
        </div>

        <p className="max-w-[280px] text-xs leading-relaxed text-[#777b83]">
          Exploring data, developing software and building
          meaningful digital solutions.
        </p>

        <p className="mt-3 text-[10px] text-[#999ba1]">
          © 2026 {profile.name}
        </p>
      </div>

      {/* Links */}
      <div className="flex flex-col items-start gap-3">
        <h4 className="text-[11px] font-medium">Links</h4>

        <a href="#projects" className="footer-link">Projects</a>
        <a href="#skills" className="footer-link">Skills</a>
        <a href="#about" className="footer-link">About</a>      </div>

      {/* Contact */}
      <div className="flex flex-col items-start gap-3">
        <h4 className="text-[11px] font-medium">Contact</h4>

        <a
          href={`mailto:${profile.email}`}
          className="footer-link break-all"
        >
          {profile.email}
        </a>

        <a
          href={`tel:${profile.phone.replace(/\s/g, "")}`}
          className="footer-link whitespace-nowrap"
        >
          {profile.phone}
        </a>

        <SocialLinks />
      </div>
    </footer>
  );
}