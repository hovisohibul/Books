"use client";
import { useFloating } from "@floating-ui/react";
import React, {
  Dispatch,
  SetStateAction,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import Button from "../button";
import { cn } from "@/lib/util";

type RenderItems<T> = (
  item: T,
  index: number,
  setOpen: VoidFunction,
) => React.ReactNode;

interface IDropdown<T> {
  data?: readonly T[];
  render: RenderItems<T>;
  keyBy?: (item: T, index: number) => React.Key;
  className?: string;
  title?: string;
}

export default function Dropdown<T>({
  data,
  className,
  render,
  keyBy,
  title,
}: IDropdown<T>) {
  const [open, setOpen] = useState<boolean>(false);
  const divRef = useRef<HTMLDivElement>(null);

  const { refs, floatingStyles } = useFloating({
    open,
    onOpenChange: setOpen,
  });

  const close = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (divRef.current && !divRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    if (open) document.addEventListener("mousedown", handleClick);

    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  return (
    <div className="relative" ref={divRef}>
      <Button
        ref={refs.setReference}
        className={cn(className)}
        onClick={() => setOpen(!open)}
      >
        {title}
      </Button>
      {open && (
        <div
          ref={refs.setFloating}
          style={floatingStyles}
          className="z-50 bg-white flex flex-col gap-2 px-2 py-1 w-full"
        >
          {data?.map((item, index) => (
            <div key={keyBy?.(item, index) ?? index}>
              {render(item, index, close)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
