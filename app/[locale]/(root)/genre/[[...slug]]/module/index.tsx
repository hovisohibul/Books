"use client";

import CardCategory from "@/component/shared/card/CardCategory";
import Header from "@/component/shared/header";
import Mapping from "@/component/shared/Mapping";
import Pagination from "@/component/shared/pagination";
import { useAllGenre } from "@/config/query/genre";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";

export default function GenreIndex() {
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams.toString());
  const search = params.get("genre") || "";
  const page = Number(params.get("page") || 1);
  const { push } = useRouter();

  const { genreItems, isLoading } = useAllGenre({
    page,
    page_size: 32,
    search,
  });
  return (
    <div className="flex flex-col gap-6">
      <Header title="Genre" sub="Page for all Genre" isSearch params="genre" />
      <Mapping
        data={genreItems}
        isLoading={isLoading}
        columns="col5"
        render={(item) => (
          <CardCategory
            title={item?.name}
            onClick={() => push(`./genre/${item?.id}`)}
          />
        )}
      />
      <Pagination total={32} />
    </div>
  );
}
