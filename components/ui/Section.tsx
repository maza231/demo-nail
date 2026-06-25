import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  id?: string;
  className?: string;
  /** Sfondo alternativo per ritmo visivo tra le sezioni. */
  muted?: boolean;
};

export default function Section({ children, id, className = "", muted }: Props) {
  return (
    <section
      id={id}
      className={`${muted ? "bg-nude/40" : ""} py-16 sm:py-20 lg:py-24 ${className}`}
    >
      <div className="container-max container-px">{children}</div>
    </section>
  );
}

type HeaderProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
};

export function SectionHeader({ eyebrow, title, subtitle, center }: HeaderProps) {
  return (
    <div className={`mb-10 sm:mb-14 ${center ? "mx-auto max-w-2xl text-center" : ""}`}>
      {eyebrow && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-mauve">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl leading-tight text-ink sm:text-4xl">{title}</h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-ink/70">{subtitle}</p>
      )}
    </div>
  );
}
