import { skillGroups } from "../../data/skills";
import SectionHeading from "../common/SectionHeading";
import Tag from "../common/Tag";

export default function Skills() {
  return (
    <section
      id="skills"
      className="mt-20 scroll-mt-24 border-t border-[#eae8e5] pt-10"
    >
      <SectionHeading
        eyebrow="What I work with"
        title="Technical Skills"
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-3 text-xs font-medium text-[#343b44]">
              {group.title}
            </h3>

            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <Tag key={skill}>{skill}</Tag>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}