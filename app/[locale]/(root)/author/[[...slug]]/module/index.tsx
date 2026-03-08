"use client";

import CardCategory from "@/component/shared/card/CardCategory";
import Header from "@/component/shared/header";
import Mapping from "@/component/shared/Mapping";
import Pagination from "@/component/shared/pagination";
import { useAllAuthor } from "@/config/query/author";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";

function AuthorIndex() {
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams.toString());
  const search = params.get("author") || "";
  const page = Number(params.get("page") || 1);

  const { authorItems, isLoading } = useAllAuthor({
    page,
    page_size: 32,
    search,
  });

  const { push } = useRouter();

  return (
    <div className="flex flex-col gap-6">
      <Header
        title="Author"
        sub="Page for all Author"
        isSearch
        params="author"
      />
      <Mapping
        data={authorItems}
        isLoading={isLoading}
        columns="col6"
        render={(item) => (
          <CardCategory
            title={item.name}
            onClick={() => push(`/author/${item.id}`)}
          />
        )}
      />
      <Pagination total={32} />
    </div>
  );
}

export default AuthorIndex;
