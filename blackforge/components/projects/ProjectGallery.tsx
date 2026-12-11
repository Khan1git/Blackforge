type ProjectGalleryProps = {
  images: string[];
  client: string;
};

/** Visual-first product screens — equal phone frames, scroll on small viewports. */
export function ProjectGallery({ images, client }: ProjectGalleryProps) {
  if (images.length === 0) return null;

  const svgHeavy = images.every((src) => src.endsWith(".svg"));

  return (
    <section
      aria-label={`${client} product screens`}
      className="border-b border-line"
    >
      <div className="shell py-10 md:py-14">
        <div
          className={
            svgHeavy
              ? "grid gap-4 md:grid-cols-3"
              : "-mx-5 flex gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-5"
          }
        >
          {images.map((src, index) => {
            const isSvg = src.endsWith(".svg");
            return (
              <figure
                key={src}
                className={
                  isSvg
                    ? "overflow-hidden border border-line bg-surface-strong"
                    : "w-[46vw] max-w-[220px] shrink-0 overflow-hidden border border-line bg-surface-strong sm:w-[30vw] md:max-w-none md:w-auto"
                }
              >
                {isSvg ? (
                  <object
                    data={src}
                    type="image/svg+xml"
                    aria-label={`${client} UI`}
                    className="aspect-[16/10] w-full bg-[#F4F5F7]"
                  >
                    <img
                      src={src}
                      alt=""
                      className="aspect-[16/10] w-full object-contain object-top"
                    />
                  </object>
                ) : (
                  <img
                    src={src}
                    alt=""
                    loading={index < 2 ? "eager" : "lazy"}
                    decoding="async"
                    className="aspect-[9/19] w-full object-cover object-top"
                  />
                )}
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
