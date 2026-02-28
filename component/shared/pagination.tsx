import { useSearchParams } from "next/navigation";
import { LuArrowRight } from "react-icons/lu";
import React from "react";
import { cn } from "@/lib/util";

export default function Pagination({ total }: { total: number }) {
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams);
  const currentPage = Number(searchParams.get("page") || 1);

  const page = Math.max(1, Math.min(currentPage, total || 1));

  const pages = formatToArray(page, total);

  const handlePage = (numPage: number) => {
    if (numPage < 1 || numPage > total || numPage === page) return;

    params.set("page", String(numPage));

    window.history.pushState(null, "", "?" + params.toString());
  };

  return (
    <div className="flex items-center gap-2 justify-end relative">
      <button
        className="disabled:opacity-15 disabled:cursor-not-allowed cursor-pointer w-fit"
        disabled={page === 1}
        onClick={() => handlePage(page - 1)}
      >
        <LuArrowRight size={16} className="rotate-180" />
      </button>
      <div className="flex items-center gap-2">
        {pages.map((item, index) =>
          item === "..." ? (
            <span
              key={`dot-${index}`}
              className="px-3 flex items-center justify-center min-w-[30px]"
            >
              ...
            </span>
          ) : (
            <button
              key={`page-${index}`}
              className={cn(
                "w-7 h-7 rounded-full flex items-center justify-center text-[14px] cursor-pointer",
                item === page && "bg-blue-400 text-white",
              )}
              type="button"
              onClick={() => handlePage(Number(item))}
            >
              {item}
            </button>
          ),
        )}
      </div>
      <button
        className="disabled:opacity-15 disabled:cursor-not-allowed cursor-pointer w-fit"
        disabled={page === total || total === 0}
        onClick={() => handlePage(page + 1)}
      >
        <LuArrowRight size={16} />
      </button>
    </div>
  );
}

// const formatToArray = (current: number, total: number) => {
//     if(total <= 0) return []
//     if(total === 1) return [1]

//     if(total <= 3){
//         return Array.from({length: total}, (_, i) => i + 1)
//     }

//     // limit pagination to 3 number
//     const safeCurrent = Math.max(1, Math.min(current, total))

//     let start = safeCurrent - 1
//     let end = safeCurrent + 1

//     if(start < 1){
//         start = 1
//         end = 3
//     }

//     if(end > total){
//         end = total
//         start = total - 2
//     }

//     const page: (number | string)[] = []

//     for(let i = start; i <= end; i++){
//         page.push(i)
//     }

//     if(end < total - 1){
//         page.push('...')
//         page.push(total)
//     }else if(end < total){
//         for(let i = end; i <= total; i++){
//             page.push(i)
//         }
//     }

//     return page
// }

const formatToArray = (current: number, total: number) => {
  if (total <= 0) return [];
  if (total === 1) return [1];

  const safeCurrent = Math.max(1, Math.min(current, total));

  const pages: (number | string)[] = [];

  // Jika total kecil, tampilkan semua
  if (total <= 5) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const start = Math.max(2, safeCurrent - 1);
  const end = Math.min(total - 1, safeCurrent + 1);

  // Selalu tampilkan page pertama
  pages.push(1);

  // Tambahkan titik kiri jika perlu
  if (start > 2) {
    pages.push("...");
  }

  // Tambahkan range tengah
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  // Tambahkan titik kanan jika perlu
  if (end < total - 1) {
    pages.push("...");
  }

  // Selalu tampilkan page terakhir
  pages.push(total);

  return pages;
};
