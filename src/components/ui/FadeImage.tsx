"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** next/image that fades in once it has loaded. */
export function FadeImage({ className, onLoad, alt, ...props }: ImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  // An image served from cache can finish loading before React attaches onLoad.
  useEffect(() => {
    if (ref.current?.complete) setLoaded(true);
  }, []);

  // Priority (above the fold) images are visible straight away so they can paint before
  // JavaScript runs. Everything else fades in once loaded.
  const eager = Boolean(props.priority);

  return (
    <Image
      ref={ref}
      alt={alt}
      className={cn(!eager && "img-fade", className)}
      data-loaded={eager ? undefined : loaded}
      onLoad={(event) => {
        setLoaded(true);
        onLoad?.(event);
      }}
      {...props}
    />
  );
}
