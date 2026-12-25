import Link from "next/link";
import { HandHeart, Users } from "lucide-react";

/** Sticky Volunteer / Donate buttons on phones and tablets. */
export function MobileActionBar() {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 border-t border-gray-200 shadow-[0_-4px_12px_rgba(0,0,0,0.06)] px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] grid grid-cols-2 gap-2">
      <Link href="/volunteer" className="flex items-center justify-center gap-2 py-3 rounded-lg border-2 border-pdm-blue text-pdm-blue font-bold text-sm">
        <Users size={18} /> Volunteer
      </Link>
      <Link href="/donate" className="flex items-center justify-center gap-2 py-3 rounded-lg bg-pdm-green text-white font-bold text-sm shadow">
        <HandHeart size={18} /> Donate
      </Link>
    </div>
  );
}
