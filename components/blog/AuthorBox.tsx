export default function AuthorBox() {
  return (
    <div className="flex items-start gap-4 border-t-2 border-ink pt-8 mt-10">
      <div
        aria-hidden="true"
        className="shrink-0 w-12 h-12 bg-ink text-white flex items-center justify-center font-plexmono text-[14px]"
      >
        LM
      </div>
      <div>
        <p className="m-0 mb-1 font-grotesk font-extrabold text-[18px] text-ink tracking-[-0.02em]">
          Lars Mullert Pedersen
        </p>
        <p className="m-0 font-ptserif text-[16px] leading-[1.5] text-text-muted">
          Cand.psych., Aalborg Universitet 2025. Grundlægger af JournalKlar.
        </p>
      </div>
    </div>
  )
}
