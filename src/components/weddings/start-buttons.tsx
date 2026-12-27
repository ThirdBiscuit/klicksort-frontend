import { ButtonLink } from "@/components/ui/button";
import { routes } from "@/lib/routes";

export function StartButtons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 phone:gap-2 ${className}`}>
      <ButtonLink variant="primary" href={routes.start}>
        Create a wedding
      </ButtonLink>
      <ButtonLink variant="outline" href={routes.guest}>
        Try it as a guest
      </ButtonLink>
    </div>
  );
}
