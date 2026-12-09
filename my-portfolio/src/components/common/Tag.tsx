interface TagProps {
  children: string;
}

export default function Tag({ children }: TagProps) {
  return (
    <span className="rounded-full bg-[#f0efed] px-3 py-1.5 text-[11px] text-[#666b73]">
      {children}
    </span>
  );
}