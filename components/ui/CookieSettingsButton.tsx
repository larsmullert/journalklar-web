"use client";

export default function CookieSettingsButton() {
  return (
    <button
      onClick={() => window.dispatchEvent(new Event("openCookieSettings"))}
      className="block font-grotesk text-[17px] font-normal text-ink no-underline hover:underline underline-offset-4 leading-[1.5] bg-transparent border-none p-0 cursor-pointer text-left"
    >
      Cookieindstillinger
    </button>
  );
}
