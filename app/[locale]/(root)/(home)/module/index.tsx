"use client";
import CardCategory from "@/component/shared/card/CardCategory";
import CardHome from "@/component/shared/card/CardHome";
import CarouselCard from "@/component/shared/carousel";
import Mapping from "@/component/shared/Mapping";
import { useAllAuthor } from "@/config/query/author";
import { useAllBooks } from "@/config/query/books";
import { useAllCollective } from "@/config/query/collective";
import { useAllGenre } from "@/config/query/genre";
import { cn } from "@/lib/util";
import { useRouter } from "next/navigation";
import React from "react";

export default function HomeIndex() {
  const { bookItems, isLoading } = useAllBooks();

  const { collectItems, isLoading: loading } = useAllCollective();

  const { authorItems, isLoading: ALoading } = useAllAuthor();

  const { genreItems, isLoading: GLoading } = useAllGenre();

  const { push } = useRouter();

  return (
    <div className="p-5 flex flex-col gap-6">
      <CarouselCard
        title="Category"
        data={collectItems}
        isLoading={loading}
        length={10}
        render={(item, index) => {
          const takeCategory = item.name.replace("Category: ", "");

          const lastIndex = index === collectItems?.length - 1;

          if (lastIndex) {
            return (
              <CardCategory
                title="Many More"
                onClick={() => push("/category")}
                className="text-blue-600 hover:text-black"
              />
            );
          }

          return (
            <CardCategory
              title={takeCategory}
              className="overflow-hidden"
              onClick={() => push(`/category/${item.id}`)}
            />
          );
        }}
      />

      <CarouselCard
        title="Author"
        data={authorItems}
        isLoading={ALoading}
        length={10}
        render={(item, index) => {
          const lastIndex = index === authorItems?.length - 1;

          if (lastIndex) {
            return (
              <CardCategory
                title="Many More"
                onClick={() => push("/author")}
                className="text-blue-600 hover:text-black"
              />
            );
          }

          return (
            <CardCategory
              title={item.name}
              onClick={() => push(`/author/${item.id}`)}
            />
          );
        }}
      />

      <CarouselCard
        title="Genre"
        data={genreItems}
        isLoading={GLoading}
        length={10}
        render={(item, index) => {
          const lastIndex = index === genreItems?.length - 1;

          if (lastIndex) {
            return (
              <CardCategory
                title="Many More"
                onClick={() => push("/genre")}
                className="text-blue-600 hover:text-black"
              />
            );
          }

          return (
            <CardCategory
              title={item.name}
              onClick={() => push(`/genre/${item.id}`)}
            />
          );
        }}
      />

      <Mapping
        data={bookItems}
        title="Books"
        columns="col5"
        isLoading={isLoading}
        size={10}
        isCard
        render={(item) => (
          <CardHome
            image={item.cover_image}
            title={item.title}
            author={item.authors.map((i) => i.name).join("")}
            date={item.issued}
            score={item.reading_ease_score}
            summary={item.summary}
            onClick={() => push(`/book/${item.id}`)}
          />
        )}
      />
    </div>
  );
}
