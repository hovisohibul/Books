import { cn } from "@/lib/util";
import Link from "next/link";
import React from "react";

export default function TableRead({
  items,
}: {
  items: {
    url: string;
    title: string;
  }[];
}) {
  return (
    <div className="flex flex-col">
      <div className="p-2 border-b border-neutral-400">
        <p className="text-[14px] font-medium">Link Read</p>
      </div>
      {items.map((itm, idx) => (
        <div
          key={idx}
          className={cn(
            "p-2 border-b border-neutral-400",
            // idx === items.length - 1 && 'border-transparent'
          )}
        >
          <Link href={itm.url} target="_blank" rel="noopener">
            <p className="text-[14px] hover:text-blue-400 cursor-pointer">
              {itm.title}
            </p>
          </Link>
        </div>
      ))}
    </div>
  );
}
