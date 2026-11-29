import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";
import { cld, srcSet } from "@/lib/archive";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet"> & {
  src: string;
  /**
   * width:height frame used from tablet width up (Cloudinary smart-crops to the subject).
   * On phones the photo is always delivered and shown uncropped, in its own proportions.
   */
  ratio?: number;
  widths?: number[];
  sizes?: string;
  priority?: boolean;
};

export default function Photo({ src, ratio, widths, sizes = "100vw", priority, className = "", alt = "", onLoad, ...rest }: Props) {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  // images served from cache can finish before React attaches onLoad
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth > 0) setLoaded(true);
  }, [src]);

  const img = (
    <img
      {...rest}
      ref={ref}
      src={cld(src, { w: 1200 })}
      srcSet={srcSet(src, widths)}
      sizes={sizes}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      // @ts-expect-error fetchpriority is valid HTML but not yet in React's types
      fetchpriority={priority ? "high" : undefined}
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      onError={() => setLoaded(true)}
      className={`transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"} ${className}`}
    />
  );

  if (!ratio) return img;

  return (
    <picture className="contents">
      <source media="(min-width: 768px)" srcSet={srcSet(src, widths, { ratio })} sizes={sizes} />
      {img}
    </picture>
  );
}
