import React from "react";

export default function Skeleton({ length }: { length: number }) {
  return (
    <>
      {Array.from({ length }).map((_, i) => (
        <div
          key={i}
          className="p-4 rounded-xl border border-neutral-200 dark:bg-neutral-800 animate-pulse aspect-square w-[140px] h-[140px]"
        >
          <div className="bg-neutral-50 dark:bg-neutral-800 rounded-lg h-40"></div>
        </div>
      ))}
    </>
  );
}
