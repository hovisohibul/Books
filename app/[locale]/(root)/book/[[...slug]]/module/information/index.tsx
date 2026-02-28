import Button from "@/component/shared/button";
import Dropdown from "@/component/shared/dropdown";
import ImageComponent from "@/component/shared/image";
import Mapping from "@/component/shared/Mapping";
import { useBooksById } from "@/config/query/books";
import { useFormatDate } from "@/lib/util";
import { useRouter } from "next/navigation";
import React from "react";

export default function Information({ slug }: { slug: string }) {
  const { booksItems, isLoading } = useBooksById(slug);

  const itemsBooks = booksItems.find(
    (item) => String(item.id) === slug,
  ) as IBooks;

  const { push } = useRouter();

  const formatType = (type: string) => {
    switch (true) {
      case type.includes("text/plain"):
        return "Plain Text";
      case type.includes("html"):
        return "HTML Version";
      case type.includes("epub"):
        return "Epub Format";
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
        <Dropdown
          data={arrayFormat}
          title="Read"
          className="bg-blue-600 text-white w-full"
          render={(item, _, setOpen) => (
            <div
              className="cursor-pointer"
              onClick={() => {
                setOpen();
                window.open(item.url, "_blank");
              }}
            >
              {item.title}
            </div>
          )}
        />
        {/* <Button
                    className='bg-blue-600 text-white'
                    onClick={() => push(`./${slug}/text`)}
                >
                    Read
                </Button> */}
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
