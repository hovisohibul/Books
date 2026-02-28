"use client";
import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { IoChevronBack } from "react-icons/io5";
import style from "@/style/component/carousel.module.css";
import { cn } from "@/lib/util";
import Skeleton from "@/component/ui/loading";

type RenderItems<T> = (item: T, index: number) => React.ReactNode;

interface ICarouselProps<T> {
  title?: string;
  data?: readonly T[];
  render: RenderItems<T>;
  keyBy?: (item: T, index: number) => React.Key;
  isLoading?: boolean;
  length?: number;
}

export default function CarouselCard<T>({
  title,
  render,
  data,
  keyBy,
  isLoading,
  length,
}: ICarouselProps<T>) {
  const [emblaRef, emblaApi] = useEmblaCarousel();

  const [isPrev, setIsPrev] = useState<boolean>(false);
  const [isNext, setIsNext] = useState<boolean>(false);

  const prevHandle = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const nextHandle = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    const updateButton = () => {
      setIsPrev(emblaApi.canScrollPrev());
      setIsNext(emblaApi.canScrollNext());
    };

    updateButton();

    emblaApi.on("select", updateButton);
    emblaApi.on("reInit", updateButton);

    return () => {
      emblaApi.off("select", updateButton);
      emblaApi.off("reInit", updateButton);
    };
  }, [emblaApi]);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-between items-center">
        {title && (
          <h3 className="text-[24px] font-medium leading-4">{title}</h3>
        )}
        <div className="flex gap-4">
          <button
            type="button"
            className={cn(
              "flex justify-center items-center p-1 rounded-full bg-neutral-50/75 shadow-md cursor-pointer",
              // isPrev && 'opacity-0 cursor-not-allowed'
            )}
            // disabled={isNext}
            onClick={prevHandle}
          >
            <IoChevronBack />
          </button>
          <button
            type="button"
            className={cn(
              "flex justify-center items-center p-1 rounded-full bg-neutral-50/75 shadow-md cursor-pointer",
              // isNext && 'opacity-0 cursor-not-allowed'
            )}
            // disabled={isPrev}
            onClick={nextHandle}
          >
            <IoChevronBack className="rotate-180" />
          </button>
        </div>
      </div>

      <div className={style.embla} ref={emblaRef}>
        <div className={style["embla-viewport"]}>
          {isLoading && <Skeleton length={length as number} />}
          {data?.map((item, index) => (
            <div
              key={keyBy?.(item, index) ?? index}
              className={cn(style["embla-slide"], "cursor-grabbing")}
            >
              {render(item, index)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
