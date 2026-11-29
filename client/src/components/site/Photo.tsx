import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";
import { cld, srcSet } from "@/lib/archive";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet"> & {
  src: string;
  /** width:height crop ratio, e.g. 16/10. Omit to keep the original frame. */
  ratio?: number;
  widths?: number[];
  sizes?: string;
  priority?: boolean;
};

/** Responsive Cloudinary image that fades in once decoded. */
export default function Photo({ src, ratio, widths, sizes = "100vw", priority, className = "", alt = "", onLoad, ...rest }: Props) {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  // images served from cache can finish before React attaches onLoad
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth > 0) setLoaded(true);
  }, [src]);
  const base = ratio ? cld(src, { w: 1200, h: Math.round(1200 / ratio), crop: "fill" }) : cld(src, { w: 1200 });
  return (
    <img
      {...rest}
      ref={ref}
      src={base}
      srcSet={srcSet(src, widths, ratio ? { ratio } : undefined)}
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
}
