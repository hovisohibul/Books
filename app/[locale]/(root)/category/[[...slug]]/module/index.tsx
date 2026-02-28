"use client";
import CardCategory from "@/component/shared/card/CardCategory";
import Header from "@/component/shared/header";
import Mapping from "@/component/shared/Mapping";
import Pagination from "@/component/shared/pagination";
import { useAllCollective } from "@/config/query/collective";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";

export default function CategoryIndex() {
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams.toString());
  const page = Number(params.get("page") || 1);
  const search = params.get("category") || "";

  const { push } = useRouter();

  const { collectItems, isLoading } = useAllCollective({
    page,
    search,
  });

  return (
    <div className="flex flex-col gap-6">
      <Header
        title="Category"
        sub="Page for all category books"
        isSearch
        params="category"
      />
      <Mapping
        data={collectItems}
        isLoading={isLoading}
        columns="col6"
        size={32}
        render={(item) => (
          <CardCategory
            title={item.name.replace("Category: ", "")}
            className="w-62.5 h-62.5 overflow-hidden"
            onClick={() => push(`/category/${item.id}`)}
          />
        )}
      />
      <Pagination total={32} />
    </div>
  );
}
