import type { Metadata, Viewport } from "next";
import { KeepAwake } from "@/components/keep-awake";
import { profile } from "@/content/profile";

/**
 * Full-screen QR code for showing on Viet's phone.
 * Add it to the Android home screen ("Add to Home screen" / "Install app") and it opens
 * like an app: no browser bar, big code, screen stays awake.
 */
export const metadata: Metadata = {
  title: "Scan to save my contact",
  robots: { index: false, follow: false },
  alternates: { canonical: "/qr" },
};

export const viewport: Viewport = { themeColor: "#1F3825" };

export default function QrPage() {
  const { name, card } = profile;
  return (
    <div
      data-fullscreen
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center gap-7 bg-[#1F3825] px-6 text-[#F1EFE6]"
    >
      <KeepAwake />
      <div className="text-center">
        <h1 className="font-display text-[1.9rem] font-semibold leading-tight tracking-tight">Scan to save my contact</h1>
        <p className="mt-1.5 text-[1.0625rem] text-[#C9D3C4]">Point your phone&apos;s camera here</p>
      </div>

      {/* Cream frame mirrors the business card. The code itself has its own quiet zone. */}
      <div className="w-full max-w-[min(86vw,58vh)] rounded-[2rem] border-[3px] border-[#F1EFE6] p-2.5">
        {/* eslint-disable-next-line @next/next/no-img-element -- static SVG, no optimization needed */}
        <img
          src="/qr/card-qr.svg"
          alt={`QR code linking to ${card.qrUrl}`}
          className="block aspect-square w-full rounded-[1.4rem]"
          style={{ imageRendering: "pixelated" }}
        />
      </div>

      <div className="text-center">
        <p className="font-display text-2xl font-semibold tracking-tight">{name}</p>
        <p className="mt-1 text-[#C9D3C4]">{card.title}</p>
        <span className="mt-4 inline-block rounded-full bg-[#F4AE35] px-3.5 py-1 font-display text-sm font-semibold text-[#1F3825]">
          {card.org}
        </span>
      </div>
    </div>
  );
}
