import { ShieldCheck } from "lucide-react";

export function PrivacyBanner() {
  return (
    <div className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-emerald-900">
      <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-600" />
      <span>
        <strong>100% Safe:</strong> Aapki photo aur PDF aapke phone me hi rehti
        hai — server par upload nahi hoti.
      </span>
    </div>
  );
}
