import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy - FormMitra",
  description:
    "FormMitra Privacy Policy: Aapki photo aur PDF server par upload ya save nahi hoti. Saare tools browser me chalte hain.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-6">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2D5B]">
        Privacy Policy
      </h1>

      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 flex items-start gap-3">
        <ShieldCheck className="h-6 w-6 shrink-0 text-emerald-700 mt-0.5" />
        <p className="text-sm sm:text-base font-bold text-emerald-950">
          Sabse Zaroori Baat: Aapki photo, signature aur PDF document kabhi bhi
          FormMitra ke server par upload ya save nahi hoti. Saari processing
          100% aapke phone ya computer ke browser me hoti hai.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#0B2D5B]">
            1. Files aur Data Processing
          </h2>
          <p>
            Jab aap Photo Resizer, Signature Resizer, Image Compressor, PDF
            Compressor ya Image to PDF tool use karte hain, to aapki files
            HTML5 Canvas aur browser JavaScript ke zariye locally aapke device
            me process hoti hain. Koi backend server ya database aapki images
            store nahi karta.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#0B2D5B]">
            2. Bina Login / Sign-up
          </h2>
          <p>
            FormMitra par tools use karne ke liye aapko apna naam, email, mobile
            number ya password dene ki zaroorat nahi hai.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#0B2D5B]">
            3. Analytics aur Cookies
          </h2>
          <p>
            Website traffic samajhne aur tools ko behtar banane ke liye hum
            Google Analytics jaise basic analytics tools ka upyog kar sakte hain,
            jo sirf page views aur device type jaisi anonymous jankari dekhte
            hain — aapki files nahi. Bhavishya me Google AdSense vigyapan dikhane
            par third-party cookies ka upyog ho sakta hai.
          </p>
        </section>
      </div>
    </div>
  );
}
