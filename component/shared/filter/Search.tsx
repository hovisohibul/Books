"use client";
import { cn } from "@/lib/util";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";

interface ISearch {
  contentClass?: string;
  inputClass?: string;
  isTitle?: boolean;
  placeHolder?: string;
  paramsKey?: string;
}

export default function Search({
  contentClass,
  inputClass,
  isTitle = false,
  placeHolder = "Find by Title",
  paramsKey = "q",
}: ISearch) {
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams.toString());
  const q = params.get(paramsKey) || "";

  const [value, setValue] = useState<string>(q);

  const onChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = ev.target;

    setValue(value);
  };

  useEffect(() => {
    setValue(q);
  }, [q]);

  useEffect(() => {
    const timing = setTimeout(() => {
      if (!value) {
        params.delete(paramsKey);
      } else {
        params.set(paramsKey, value);
      }

      window.history.pushState(null, "", "?" + params.toString());
    }, 500);

    return () => clearTimeout(timing);
  }, [value]);

  return (
    <div className={cn("flex flex-col gap-2", contentClass)}>
      {isTitle && <p className="text-[14px]">Search</p>}
      <input
        className={cn(
          "w-full focus:outline-none rounded-lg py-1 px-2 border border-blue-600",
          inputClass,
        )}
        placeholder={placeHolder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
