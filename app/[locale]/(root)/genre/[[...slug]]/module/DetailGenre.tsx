"use client";

import CardHome from "@/component/shared/card/CardHome";
import Header from "@/component/shared/header";
import Mapping from "@/component/shared/Mapping";
import { useGenreById } from "@/config/query/genre";
import { useRouter } from "next/navigation";
import React from "react";

export default function DetailGenre({ slug }: { slug: string }) {
  const { genreItems, isLoading } = useGenreById(slug);

  const items = genreItems.find((i) => String(i.id) === slug) as IGenreId;

  const { push } = useRouter();

  return (
    <div className="flex flex-col gap-6">
      <Header title={items?.name} />

      <Mapping
        data={items?.books}
        isLoading={isLoading}
        columns="col5"
        isCard
        render={(item) => (
          <CardHome
            image=""
            title={item?.title}
            author={item?.authors?.map((i) => i.name).join(", ")}
            date={item?.issued}
            score=""
            summary=""
            onClick={() => push(`/book/${item?.id}`)}
          />
        )}
      />
    </div>
  );
}
