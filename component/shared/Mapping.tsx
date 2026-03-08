"use client";
import { cn } from "@/lib/util";
import React from "react";
import { PiEmpty } from "react-icons/pi";
import Skeleton from "../ui/loading";

type RenderItem<T> = (item: T, index: number) => React.ReactNode;

interface IMapping<T> {
  data?: readonly T[];
  render: RenderItem<T>;
  keyBy?: (item: T, index: number) => React.Key;
  isLoading?: boolean;
  className?: string;
  columns?: "" | "col1" | "col2" | "col3" | "col4" | "col5" | "col6";
  size?: number;
  isCard?: boolean;
  title?: string;
}

export default function Mapping<T>({
  data = [],
  render,
  keyBy,
  isLoading = false,
  className,
  columns = "",
  size,
  isCard = false,
  title,
}: IMapping<T>) {
  const useColumns = (
    value: "" | "col1" | "col2" | "col3" | "col4" | "col5" | "col6",
  ) => {
    switch (value) {
      case "col1":
        return "grid grid-cols-1 gap-4";
      case "col2":
        return "grid md:grid-cols-2 grid-cols-1 gap-4";
      case "col3":
        return "grid md:grid-cols-3 grid-cols-1 gap-4";
      case "col4":
        return "grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-4";
      case "col5":
        return "grid lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4";
      case "col6":
        return "grid lg:grid-cols-6 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4";
      default:
        return "";
    }
  };

  if (isLoading) {
    if (isCard) {
      return (
        <div className={cn(useColumns(columns), className)}>
          {Array.from({ length: size as number }).map((_, i) => (
            <div
              key={i}
              className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 animate-pulse space-y-3"
            >
              <div className="h-40 bg-neutral-200 dark:bg-neutral-800 rounded-lg" />
              <div className="h-4 w-3/4 bg-neutral-200 dark:bg-neutral-800 rounded" />
              <div className="h-4 w-1/2 bg-neutral-200 dark:bg-neutral-800 rounded" />
            </div>
          ))}
        </div>
      );
    } else {
      return (
        <div className={cn(className, useColumns(columns))}>
          {Array.from({ length: size as number }).map((_, i) => (
            <div
              key={i}
              className="p-4 rounded-xl border border-neutral-200 dark:bg-neutral-800 animate-pulse w-[140px]"
            >
              <div className="bg-neutral-50 dark:bg-neutral-800 rounded-lg h-[10px]"></div>
            </div>
          ))}
        </div>
      );
    }
  }

  if (!data.length && !isLoading) {
    return (
      <div className="flex items-center justify-center gap-2 opacity-50">
        <PiEmpty size={38} />
        <p className="font-semibold">No Data Available</p>
      </div>
    );
  }

  return (
    <>
      {title && (
        <h3 className="text-[24px] font-medium leading-4 mb-3">{title}</h3>
      )}
      <div className={cn(className, useColumns(columns))}>
        {data.map((item, index) => (
          <div key={keyBy?.(item, index) ?? index}>{render(item, index)}</div>
        ))}
      </div>
    </>
  );
}
