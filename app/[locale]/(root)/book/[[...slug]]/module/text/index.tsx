import { useBookByText } from "@/config/query/books";
import { parseBook } from "@/lib/util";
import React, { useEffect, useMemo } from "react";

export default function TextRead({ slug }: { slug: string }) {
  const { textBook, isLoading } = useBookByText(slug, {
    cleaning_mode: "simple",
  });

  // const textStory = parseBook(textBook?.text)
  const textStory = useMemo(() => {
    return parseBook(textBook?.text);
  }, [textBook?.text]);

  // console.log(textBook?.text, 'Table Content')
  console.log(textStory?.chapters, "Cek Chapters");

  return (
    <div className="min-h-screen flex flex-col gap-4">
      <div className="flex justify-between"></div>
      {/* Header */}

      {/* Reader */}
      <div className="flex justify-center">
        <div className="w-full max-w-3xl px-6 py-10 leading-8 text-neutral-800">
          {textStory?.chapters
            ?.filter((item) => item.content !== "")
            .map((chapter, index) => (
              <div key={index} className="mb-6 bg-neutral-50 p-4">
                {/* Split jadi paragraf */}
                {chapter.content
                  ?.split(/(?<=\.)\s+(?=[A-Z“])/g)
                  .map((paragraph: string, i: number) => (
                    <p key={i} className="mb-2 text-justify indent-4">
                      {paragraph}
                    </p>
                  ))}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
