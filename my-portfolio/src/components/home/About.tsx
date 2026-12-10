import SectionHeading from "../common/SectionHeading";

export default function About() {
  return (
    <section
      id="about"
      className="mt-20 scroll-mt-24 border-t border-[#eae8e5] pt-10"
    >
      <SectionHeading
        eyebrow="A little about me"
        title="Curious about technology."
      />

      <div className="max-w-[650px] space-y-4 text-[13px] leading-[1.9] text-[#777b83]">
        <p>
          I'm a fourth-year Computer Science student at the American
          University of Phnom Penh (AUPP) with an interest in
          data analytics and software development.
        </p>

        <p>
          Always Learning—I enjoy piecing together insights from data, developing responsive web applications and crafting straightforward solutions to real challenges.
        </p>
      </div>
    </section>
  );
}