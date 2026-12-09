import { experiences } from "../../data/experience";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Experience() {
  return (
    <section className="mb-9 border-t border-[#eae8e5] pt-5">
      <p className="mb-4 text-[11px] uppercase tracking-[1.8px] text-[#303740]">
        Experience
      </p>

      {experiences.map((item) => (
        <div
          key={item.company}
          className="flex flex-wrap items-start justify-between gap-3"
        >
          <div>
            <h2 className="text-[13px] font-medium text-[#303740]">
              {item.role}
            </h2>

            <p className="mt-1 text-xs text-[#777b83]">
              {item.company} · {item.location}
            </p>
          </div>

          <div className="sm:text-right">
            <p className="text-[11px] text-[#858991]">
              {item.period}
            </p>

            <Link
              to="/projects/fmis-website"
              className="mt-1 inline-flex items-center gap-1 text-xs sm:text-[10px] text-[#626b76] hover:text-black"
            >
              Related project
              <ArrowUpRight size={11} />
            </Link>
          </div>
        </div>
      ))}
    </section>
  );
}