import Link from "next/link";
import type { ReactNode } from "react";

/* Fælles byggeklodser til de underordnede sider (v2).
   Forsiden har sine egne i components/home. */

export const WRAP = "max-w-[1120px] mx-auto px-6 md:px-10";
export const SECTION_Y = "py-16 md:py-[104px]";
export const MONO = "font-plexmono";

export const H1 =
  "m-0 text-ink font-grotesk font-extrabold text-[clamp(40px,5.8vw,84px)] leading-[1.02] tracking-[-0.045em]";
/* H1 i en åbning med grafik ved siden af (halv bredde). */
export const H1_SPLIT =
  "m-0 text-ink font-grotesk font-extrabold text-[clamp(40px,4.7vw,64px)] leading-[1.02] tracking-[-0.045em]";
export const H2 =
  "m-0 font-grotesk font-extrabold text-[clamp(34px,4.4vw,64px)] leading-[1.04] tracking-[-0.04em]";
export const H2_SMALL =
  "m-0 text-ink font-grotesk font-extrabold text-[clamp(30px,3.4vw,48px)] leading-[1.05] tracking-[-0.035em]";
export const LEAD = "m-0 font-ptserif text-[20px] md:text-[22px] leading-[1.55]";
export const BODY = "m-0 font-ptserif text-[19px] md:text-[20px] leading-[1.6]";

/* Gul markering bag tekst, som "Mangler"-markeringen i udkastet. */
export function Marker({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`bg-mark px-[10px] [box-decoration-break:clone] [-webkit-box-decoration-break:clone] ${
        dark ? "text-ink" : ""
      }`}
    >
      {children}
    </span>
  );
}

/* To brødtekst-kolonner ved siden af hinanden (én kolonne på mobil). */
export function Columns({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-1 gap-x-16 gap-y-5 md:grid-cols-2">{children}</div>;
}

/* Kort med nummer og stor tekst (16 px hjørner, som principkortene). */
export function NumberCard({
  n,
  tone,
  children,
}: {
  n: string;
  tone: "mark" | "ink" | "outline";
  children: ReactNode;
}) {
  const style =
    tone === "mark"
      ? "bg-mark text-ink"
      : tone === "ink"
        ? "bg-ink text-white"
        : "bg-white text-ink border-2 border-ink";
  return (
    <div className={`${style} rounded-2xl p-7 min-h-[240px] md:min-h-[280px] flex flex-col justify-between gap-10`}>
      <div className={`${MONO} text-[15px] font-medium`}>{n}</div>
      <div className="font-grotesk font-extrabold text-[clamp(28px,2.6vw,36px)] leading-[1.05] tracking-[-0.035em]">
        {children}
      </div>
    </div>
  );
}

/* Række med streg over: titel til venstre, tekst til højre. */
export function Row({
  title,
  children,
  href,
  linkText,
  mono = false,
}: {
  title: ReactNode;
  children: ReactNode;
  href?: string;
  linkText?: string;
  mono?: boolean;
}) {
  const inner = (
    <>
      <div
        className={`md:flex-[1_1_320px] font-grotesk font-extrabold text-[22px] md:text-[26px] leading-[1.15] tracking-[-0.025em] ${
          mono ? "" : ""
        }`}
      >
        {title}
      </div>
      <div className="md:flex-[1.4_1_380px] font-ptserif text-[18px] leading-[1.55]">{children}</div>
      {href && linkText ? (
        <div className={`${MONO} md:flex-[0_0_190px] text-[14px] underline underline-offset-4`}>{linkText} →</div>
      ) : null}
    </>
  );
  const cls = "border-t-2 border-ink py-[22px] flex flex-col gap-[10px] md:flex-row md:items-baseline md:gap-x-12 text-ink";
  return href ? (
    <Link href={href} className={`${cls} no-underline`}>
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}
