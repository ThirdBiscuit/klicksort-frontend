import { ButtonLink } from "@/components/ui/button";
import { routes } from "@/lib/routes";
import { Paragraph, Section } from "./section";

export function Price() {
  return (
    <Section id="prices" aria-label="Price">
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-14 border-y-2 border-ink py-12 tab:grid-cols-1 tab:gap-[26px] phone:py-[34px]">
        <div className="text-[190px] leading-[0.8] font-bold tracking-[-0.045em] phone:text-[112px]">
          ₹499
        </div>
        <div>
          <h2 className="text-4xl leading-[1.08] font-bold tracking-[-0.016em] text-balance">
            One wedding, every function
          </h2>
          <Paragraph className="mt-2.5 max-w-[480px]">
            Up to 4,000 photos, open for 30 days. Guests don’t pay. Season booked? Ten weddings are
            ₹3,499. Use them any time.
          </Paragraph>
        </div>
        <ButtonLink variant="primary" href={routes.start}>
          Create a wedding
        </ButtonLink>
      </div>
    </Section>
  );
}
