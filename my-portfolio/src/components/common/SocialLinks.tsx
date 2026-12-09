import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Mail } from "lucide-react";
import { profile } from "../../data/profile";

export default function SocialLinks() {
  return (
    <div className="flex items-center gap-4">
      <a
        href={profile.github}
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
        className="text-[#777b83] transition hover:text-black"
      >
        <FaGithub size={17} />
      </a>

      <a
        href={profile.linkedin}
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
        className="text-[#777b83] transition hover:text-black"
      >
        <FaLinkedinIn size={17} />
      </a>

      <a
        href={`mailto:${profile.email}`}
        aria-label="Email"
        className="text-[#777b83] transition hover:text-black"
      >
        <Mail size={17} />
      </a>
    </div>
  );
}