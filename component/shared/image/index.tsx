import { BlankImage } from "@/lib/image";
import { cn, resolveImage } from "@/lib/util";
import Image, { ImageProps, StaticImageData } from "next/image";
import React, { useState } from "react";

interface IImage extends Omit<ImageProps, "src" | "alt"> {
  src: string | StaticImageData;
  alt: string;
  size?: number;
  isFill?: boolean;
  contentClass?: string;
  className?: string;
  isLoading?: boolean;
}

export default function ImageComponent({
  src,
  alt,
  size,
  isFill = false,
  className,
  isLoading = false,
  contentClass,
  ...props
}: IImage) {
  const [imgSrc, setImgSrc] = useState(resolveImage(src, BlankImage));

  return (
    <div
      className={cn(
        contentClass,
        "overflow-hidden",
        isFill && "relative",
        isLoading ? "animate-pulse bg-[#cbd5e0]" : "bg-transparent",
      )}
    >
      <Image
        src={imgSrc as any}
        alt={alt}
        className={cn(
          "size-full object-cover",
          className,
          isLoading ? "blur-xl" : "blur-0",
        )}
        onError={() => setImgSrc(BlankImage)}
        {...(isFill ? { fill: true } : { width: size, height: size })}
        {...props}
      />
    </div>
  );
}
