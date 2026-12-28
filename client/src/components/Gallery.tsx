import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const arrow =
  "absolute top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded border border-muted bg-page transition-colors hover:border-text";

/** Product photos, with arrows and thumbnails when there is more than one. */
export default function Gallery({ images, title }: { images: string[]; title: string }) {
  const [selected, setSelected] = useState(0);
  const move = (by: number) => setSelected((selected + by + images.length) % images.length);
  const many = images.length > 1;

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded bg-panel shadow-card">
        <img
          src={images[selected]}
          alt={many ? `${title}, photo ${selected + 1} of ${images.length}` : title}
          className="absolute inset-0 h-full w-full object-contain"
        />
        {many && (
          <>
            <button type="button" aria-label="Previous image" onClick={() => move(-1)} className={`${arrow} left-3`}>
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button type="button" aria-label="Next image" onClick={() => move(1)} className={`${arrow} right-3`}>
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </>
        )}
      </div>
      {many && (
        <div className="mt-3 flex gap-3">
          {images.map((image, i) => (
            <button
              key={image}
              type="button"
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === selected}
              onClick={() => setSelected(i)}
              className={`size-20 overflow-hidden rounded border-2 transition-colors ${
                i === selected ? "border-signal" : "border-transparent hover:border-muted"
              }`}
            >
              <img src={image} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
