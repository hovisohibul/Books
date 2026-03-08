import React, { Suspense } from "react";
import Search from "../filter/Search";
import Link from "next/link";

interface IHead {
  title: string;
  sub?: string;
  isSearch?: boolean;
  params?: string;
  linkSearch?: string;
}

export default function Header({
  title,
  sub,
  isSearch = false,
  params,
  linkSearch,
}: IHead) {
  return (
    <>
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-3">
          <h1 className="text-[32px] font-semibold leading-5">{title}</h1>
          {sub && <p className="font-medium">{sub}</p>}
          {linkSearch && (
            <Link
              href={linkSearch}
              target="_blank"
              className="font-medium text-blue-400 underline-offset-2"
            >
              More Details...
            </Link>
          )}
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
