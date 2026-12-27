import { Button } from "@/components/ui/button";
import { Photo } from "@/components/ui/pictures";
import type { Rules } from "@/lib/events";

// "2026-12-31" -> "31 Dec 2026"
function shortDate(date: string) {
  const day = new Date(`${date}T12:00:00`);
  if (Number.isNaN(day.getTime())) return "";
  const month = day.toLocaleDateString("en-US", { month: "short" });
  return `${day.getDate()} ${month} ${day.getFullYear()}`;
}

type Props = { name: string; date: string; rules: Rules };

// The event's page on a guest's phone. It changes while you fill in the form
export function GuestPreview({ name, date, rules }: Props) {
  return (
    <aside aria-label="What guests will see" className="sticky top-7 tab:hidden">
      <div className="flex h-[690px] flex-col overflow-hidden rounded-[54px] border-10 border-night bg-bg shadow-[0_0_0_1px_var(--edge),0_34px_60px_-30px_var(--shade)]">
        <div className="flex items-center justify-between px-5 pt-[22px] pb-3.5 text-note">
          <b className="font-bold">Your Studio</b>
          <span className="text-soft">{shortDate(date)}</span>
        </div>
        <div className="aspect-3/2">
          <Photo id="group2" alt="Sample group photo" />
        </div>
        <div className="px-5 pt-6">
          <div className="text-[36px] leading-[0.98] font-bold tracking-[-0.022em] wrap-anywhere">
            {name.trim() || "Your event"}
          </div>
          <p className="mt-2.5 text-note leading-[1.38] text-soft">
            You’re in here somewhere. One selfie finds your photos.
          </p>
        </div>
        <div className="mt-auto px-5 pb-6">
          {rules.pin && (
            <div aria-label="PIN boxes" className="mb-3 flex gap-2">
              {[1, 2, 3, 4].map((digit) => (
                <span key={digit} className="h-[54px] flex-1 rounded-[14px] border-2 border-rim" />
              ))}
            </div>
          )}
          <Button variant="primary" inert className="w-full">
            {rules.signIn ? "Continue with Google" : "Find my photos"}
          </Button>
        </div>
      </div>
      <p className="mt-[18px] mb-[1em] text-center text-note leading-[1.38] text-soft">
        What guests see
      </p>
    </aside>
  );
}
