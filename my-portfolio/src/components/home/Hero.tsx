import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profile } from "../../data/profile";
import Button from "../common/Button";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="mb-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        whileHover={{ scale: 1.04, rotate: 2 }}
        className="mb-5 flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-[#e8e8e8] text-sm font-semibold text-[#34404c]"
      >
       <img
  src="/images/profile.jpg"
  alt="Sor Rathkanidtha"
  className="h-full w-full object-cover object-[center_35%]"
/>
        <span className="absolute -z-10">SR</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
      >
        <h1 className="text-[clamp(32px,5vw,42px)] font-medium leading-tight tracking-[-1.8px] text-[#18212a]">
          {profile.name}
        </h1>

        <p className="mt-2 max-w-[390px] text-[13px] leading-relaxed text-[#777b83]">
          {profile.headline}.
        </p>

        <p className="mt-1 max-w-[390px] text-[12px] leading-relaxed text-[#777b83]">
          {profile.introduction}
        </p>
      </motion.div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button href="#projects">
          My latest work
          <ArrowDown size={13} />
        </Button>

        <Button
          href={`mailto:${profile.email}`}
          variant="light"
        >
          Let's chat
          <ArrowUpRight size={13} />
        </Button>
      </div>
    </section>
  );
}