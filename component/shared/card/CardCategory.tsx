import { cn } from "@/lib/util";
import React from "react";

interface ICard {
  title: string;
  onClick?: VoidFunction;
  className?: string;
}

export default function CardCategory({ title, onClick, className }: ICard) {
  return (
    <div
      className={cn(
        className,
        "rounded-lg px-2 py-1 aspect-square w-35 h-35 flex items-center justify-center text-center",
        "bg-neutral-50 border border-neutral-200",
        onClick && "cursor-pointer",
      )}
      onClick={() => {
        onClick && onClick();
      }}
    >
      {title}
    </div>
  );
}
