"use client";
import Header from "@/component/shared/header";
import Mapping from "@/component/shared/Mapping";
import { useCollectById } from "@/config/query/collective";
import React, { useMemo } from "react";
import CardHome from "@/component/shared/card/CardHome";
import { useRouter } from "next/navigation";

export default function Category({ slug }: { slug: string }) {
  const { collectItems, isLoading } = useCollectById(slug);

  const category = useMemo(() => {
    return collectItems.find(
      (item) => String(item.id) === slug,
    ) as ICollectiveById;
  }, [collectItems]);

  const { push } = useRouter();

  return (
    <div className="flex flex-col gap-6">
      <Header
        title={category?.name?.replace("Category: ", "")}
        sub={`Page for ${category?.name?.toLowerCase()}`}
      />
      <Mapping
        data={category?.books}
        isLoading={isLoading}
        isCard
        columns="col5"
        render={(item) => (
          <CardHome
            title={item.title}
            author={item.authors.map((i) => i.name).join("")}
            date={item.issued}
            summary=""
            score=""
            image=""
            onClick={() => push(`/book/${item.id}`)}
          />
        )}
      />
    </div>
  );
}
