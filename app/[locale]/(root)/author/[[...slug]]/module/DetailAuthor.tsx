"use client";
import CardHome from "@/component/shared/card/CardHome";
import Header from "@/component/shared/header";
import Mapping from "@/component/shared/Mapping";
import { useDetailAuthor } from "@/config/query/author";
import { useRouter } from "next/navigation";
import React from "react";

export default function DetailAuthor({ slug }: { slug: string }) {
  const { authorItems, isLoading } = useDetailAuthor(slug);

  const items = authorItems.find((i) => String(i.id) === slug) as IAuthorId;

  const { push } = useRouter();

  return (
    <div className="flex flex-col gap-6">
      <Header
        title={items?.name}
        sub={`${items?.birth_year} - ${items?.death_year}`}
        linkSearch={items?.webpage}
      />
      <Mapping
        data={items?.books}
        columns="col5"
        isLoading={isLoading}
        isCard
        render={(item) => (
          <CardHome
            title={item?.title}
            date={item?.issued}
            image=""
            author=""
            score=""
            summary=""
            onClick={() => push(`/book/${item?.id}`)}
          />
        )}
      />
    </div>
  );
}
