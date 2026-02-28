import React, { Dispatch, SetStateAction, useEffect, useRef } from "react";
import {
  useFloating,
  offset,
  flip,
  shift,
  autoUpdate,
} from "@floating-ui/react";
import { cn } from "@/lib/util";

interface ISideUser {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  children: React.ReactNode;
  buttonClass?: string;
  buttonChild?: React.ReactNode;
}

export default function SideUser({
  open,
  setOpen,
  children,
  buttonClass,
  buttonChild,
}: ISideUser) {
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { refs, floatingStyles, placement } = useFloating({
    open,
    onOpenChange: setOpen,
    placement: "right-start",
    middleware: [offset(6), flip(), shift({ padding: 6 })],
    whileElementsMounted: autoUpdate,
  });

  useEffect(() => {
    const handleClick = (mouse: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(mouse.target as Node)
      ) {
        setOpen(false);
      }
    };

    if (open) document.addEventListener("mousedown", handleClick);

    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        ref={refs.setReference}
        className={cn("cursor-pointer", buttonClass)}
        onClick={() => setOpen(!open)}
      >
        {buttonChild}
      </button>
      {open && (
        <div
          ref={refs.setFloating}
          style={floatingStyles}
          data-placement={placement}
          className="z-40 rounded-md shadow-lg bg-white p-3 flex flex-col gap-3"
        >
          {children}
        </div>
      )}
    </div>
  );
}
