type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : "text-left"} max-w-2xl`}>
      {eyebrow && (
        <p className={`mb-3 text-xs font-bold uppercase tracking-[0.24em] ${light ? "text-teal-200" : "text-teal-700"}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`font-serif text-3xl leading-tight tracking-tight sm:text-4xl lg:text-5xl ${light ? "text-white" : "text-slate-900"}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-base leading-7 sm:text-lg ${light ? "text-slate-300" : "text-slate-600"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
