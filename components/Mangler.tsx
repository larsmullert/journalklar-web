// Markering af noget, der mangler i udkastet: [MANGLER: ...] med gul baggrund.
// Samme form som i JournalKlars udkast (det er også sådan, teksten står, når man kopierer den).
// Bruges ens alle steder på sitet.
export default function Mangler({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-mark text-ink px-[5px] py-[1px] [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">
      [MANGLER: {children}]
    </span>
  )
}
