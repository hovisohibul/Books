import React from "react";
import ImageComponent from "../image";
import { AnimatePresence, motion } from "motion/react";
import { cn, useFormatDate } from "@/lib/util";

interface ICard {
  onClick?: VoidFunction;
  image: string;
  title: string;
  author: string;
  date: string | Date;
  score: string;
  summary: string;
}

export default function CardHome({
  onClick,
  image,
  title,
  author,
  date,
  score,
  summary,
}: ICard) {
  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          whileHover={{
            y: -4,
            boxShadow: "0px 12px 24px rgba(0,0,0,0.12)",
          }}
          transition={{ type: "spring", stiffness: 200, damping: 10 }}
          className={cn(
            "overflow-hidden rounded-xl flex flex-col gap-3 relative bg-neutral-50 w-full max-w-[200px] p-2 hover:-translate-y-2.5 border border-neutral-100",
            onClick && "cursor-pointer",
          )}
          onClick={() => onClick && onClick()}
        >
          <ImageComponent
            src={image}
            alt="image"
            size={400}
            contentClass="w-[180px] h-[230px] border"
          />
          <div className="flex flex-col gap-1">
            <p className="font-medium">{title}</p>
            <p className="text-[14px] text-neutral-400">{author}</p>
            <div className="flex justify-between">
              <p className="text-[12px] text-neutral-400">
                {useFormatDate(date)}
              </p>
              <p className="text-[12px] text-neutral-400">{score}</p>
            </div>
            <p className="text-[14px] text-neutral-400 line-clamp-3">
              {summary}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </>
  );
}
