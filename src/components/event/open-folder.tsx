import { Button } from "@/components/ui/button";
import { Photo } from "@/components/ui/pictures";
import { usePhone } from "@/lib/hooks";
import { commas } from "@/lib/math";
import { photoRows } from "@/lib/photo-rows";
import { useColumnWidth } from "./use-column-width";
import type { FilledFolder } from "./use-upload";

// The photos in one folder
export function OpenFolder({ folder }: { folder: FilledFolder }) {
  const { name, count, photos = [] } = folder;
  const goal = usePhone() ? 150 : 210;
  const rows = photoRows(photos, useColumnWidth(), goal, 8);

  return (
    <section aria-label={name}>
      <div className="grid gap-2">
        {rows.map((row) => (
          <div key={row[0].id} className="flex gap-2">
            {row.map(({ id, width, height }) => (
              <div key={id} style={{ width, height }} className="flex-none">
                <Photo id={id} small={width < 260} className="rounded-xl" />
              </div>
            ))}
          </div>
        ))}
      </div>
      <Button variant="outline" className="mt-[22px] w-full">
        Show the other {commas(count - photos.length)}
      </Button>
    </section>
  );
}
