import React, { Suspense } from "react";
import Search from "../filter/Search";

interface IHead {
  title: string;
  sub?: string;
  isSearch?: boolean;
  params?: string;
}

export default function Header({
  title,
  sub,
  isSearch = false,
  params,
}: IHead) {
  return (
    <>
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-3">
          <h1 className="text-[32px] font-semibold leading-5">{title}</h1>
          {sub && <p className="font-medium">{sub}</p>}
        </div>
        {isSearch && (
          <Suspense>
            <Search
              contentClass="bg-neutral-50"
              placeHolder="Search..."
              paramsKey={params}
            />
          </Suspense>
        )}
      </div>
      <div className="w-full border border-neutral-400" />
    </>
  );
}
