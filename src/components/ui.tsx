import Image, { type ImageProps } from "next/image";

/** next/image that also accepts admin uploads (/media/...) and external links. */
export function Img(props: ImageProps) {
  const src = typeof props.src === "string" ? props.src : "";
  const unoptimized = src.startsWith("/media/") || src.startsWith("http");
  return <Image {...props} alt={props.alt} unoptimized={props.unoptimized ?? unoptimized} />;
}

/** Plain text with blank lines turned into paragraphs. */
export function Paragraphs({ text, className = "" }: { text: string; className?: string }) {
  const parts = text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  return (
    <>
      {parts.map((p, i) => (
        <p key={i} className={className}>
          {p}
        </p>
      ))}
    </>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  center = true,
  light = false,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`mb-10 md:mb-12 ${center ? "text-center mx-auto max-w-3xl" : "max-w-3xl"}`}>
      {eyebrow && (
        <p className={`text-sm font-semibold uppercase tracking-widest mb-2 ${light ? "text-pdm-green" : "text-pdm-green"}`}>{eyebrow}</p>
      )}
      <h2 id={id} className={`text-3xl md:text-4xl font-bold ${light ? "text-white" : "text-pdm-blue"}`}>
        {title}
      </h2>
      <div className={`mt-4 h-1 w-16 bg-pdm-green rounded-full ${center ? "mx-auto" : ""}`} />
      {intro && <p className={`mt-5 text-lg ${light ? "text-blue-100" : "text-gray-600"}`}>{intro}</p>}
    </div>
  );
}

export function Initials({ name, className = "" }: { name: string; className?: string }) {
  const letters = name
    .replace(/^(Ms|Mr|Mrs|Dr)\.?\s+/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join("");
  return (
    <div className={`w-full h-full flex items-center justify-center bg-pdm-blue/10 text-pdm-blue font-bold ${className}`} aria-hidden="true">
      {letters}
    </div>
  );
}

export function formatDate(date: string | null | undefined, style: "long" | "short" = "long") {
  if (!date) return "";
  const d = new Date(`${date.slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { year: "numeric", month: style === "long" ? "long" : "short", day: "numeric", timeZone: "UTC" });
}

/** A page header in the same style as the existing pages. */
export function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <section className="bg-pdm-blue text-white py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{title}</h1>
        {intro && <p className="text-xl text-blue-100 max-w-2xl mx-auto">{intro}</p>}
      </div>
    </section>
  );
}
