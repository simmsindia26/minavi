type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
};

export default function SectionHeading({
  eyebrow, title, description, align = "center", light = false,
}: SectionHeadingProps) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : "text-left"} max-w-2xl`}>
      {eyebrow && (
        <p className={`mb-4 inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.22em] ${light ? "text-teal-200" : "text-teal-700"}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${light ? "bg-teal-300" : "bg-teal-600"}`} />
          {eyebrow}
        </p>
      )}
      <h2 className={`font-serif text-3xl font-semibold leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl ${light ? "text-white" : "text-slate-900"}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-sm leading-7 sm:text-base sm:leading-8 ${light ? "text-slate-300" : "text-slate-600"}`}>
          {description}
        </p>
      )}
    </div>
  );
}