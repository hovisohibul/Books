import Button from "@/component/shared/button";
import Dropdown from "@/component/shared/dropdown";
import ImageComponent from "@/component/shared/image";
import Mapping from "@/component/shared/Mapping";
import { useBooksById } from "@/config/query/books";
import { useFormatDate } from "@/lib/util";
import { useRouter } from "next/navigation";
import React from "react";
import TableRead from "./component/TableRead";

export default function Information({ slug }: { slug: string }) {
  const { booksItems, isLoading } = useBooksById(slug);

  const itemsBooks = booksItems.find(
    (item) => String(item.id) === slug,
  ) as IBooks;

  const formatType = (type: string) => {
    switch (true) {
      case type.includes("text/plain"):
        return "Plain Text";
      case type.includes("html"):
        return "HTML Version";
      case type.includes("epub"):
        return "Epub Format";
      case type.includes("mobipocket"):
        return "Mobi Ebook Image";
      case type.includes("image"):
        return "Image";
      case type.includes("text/html; charset=utf-8"):
        return "Text HTML";
      case type.includes("ascii"):
        return "Text ASCII";
      case type.includes("text/plain; charset=utf-8"):
        return "Text UTF-8";
      case type.includes("application/zip"):
        return "Zip";
      case type.includes("application/octet-stream"):
        return "Octet Stream";
      case type.includes("application/rdf+xml"):
        return "RDF";
    }
  };

  const arrayFormat = Object.entries(itemsBooks?.formats || {}).map(
    ([type, url]) => {
      const title = formatType(type);

      return {
        title,
        type,
        url,
      };
    },
  );

  return (
    <div className="flex gap-4">
      <div className="flex flex-col gap-6">
        <ImageComponent
          isLoading={isLoading}
          src={itemsBooks?.cover_image}
          alt={"cover image"}
          size={700}
          contentClass="min-w-[270px] max-h-[640px]"
        />
        <TableRead
          items={arrayFormat.map((item) => ({
            title: item.title as string,
            url: item.url,
          }))}
        />
      </div>
      <div className="flex flex-col gap-6">
        <h2 className="text-[24px] font-bold">{itemsBooks?.title}</h2>
        <div className="border w-full border-neutral-200"></div>
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <p className="text-[14px] font-medium text-neutral-400">Author</p>
            <p className="text-[14px]">
              {itemsBooks?.authors.map((item) => item.name).join("")}
            </p>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-[14px] font-medium text-neutral-400">Issued</p>
            <p className="text-[14px]">{useFormatDate(itemsBooks?.issued)}</p>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-[14px] font-medium text-neutral-400">Score</p>
            <p className="text-[14px]">{itemsBooks?.reading_ease_score}</p>
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-[14px] font-medium text-neutral-400">Summary</p>
            <p className="text-[14px]">{itemsBooks?.summary}</p>
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-[14px] font-medium text-neutral-400">Category</p>
            <Mapping
              data={itemsBooks?.bookshelves}
              isLoading={isLoading}
              size={4}
              className="flex flex-wrap gap-2"
              render={(item) => (
                <div className="rounded-full px-2 py-1 text-center bg-blue-600 text-white">
                  {item}
                </div>
              )}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
