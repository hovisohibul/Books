import { clsx, type ClassValue } from "clsx";
import { StaticImageData } from "next/image";
import { twMerge } from "tailwind-merge";
import nlp from "compromise";

export const cn = (...input: ClassValue[]) => {
  return twMerge(clsx(input));
};

export const resolveImage = (
  src?: string | StaticImageData,
  fallback?: string | StaticImageData,
) => {
  if (!src) return fallback;

  if (typeof src === "string") {
    if (!src.startsWith("/") && !src.startsWith("http")) {
      return fallback;
    }
  }

  return src;
};

export const useFormatDate = (date: string | Date): string => {
  if (!date) return "";

  const newDate = new Date(date);

  const year = newDate.getFullYear();
  const day = String(newDate.getDate()).padStart(2, "0");
  const month = String(newDate.getMonth()).padStart(2, "0");

  return `${day}/${month}/${year}`;
};

// import nlp from 'compromise'

export function parseBook(raw?: string) {
  if (!raw) return null;

  // rapikan spacing dulu
  const text = raw.replace(/\s+/g, " ").trim();

  // 1️⃣ Ambil title (biasanya sebelum "By")
  const titleMatch = text.match(/^(.*?)\s+By\s+/i);
  const title = titleMatch ? titleMatch[1].trim() : null;

  // 2️⃣ Ambil author
  const authorMatch = text.match(/By\s+([^C]+?)\s+(CONTENTS|CHAPTER|PREFACE)/i);
  const author = authorMatch ? authorMatch[1].trim() : null;

  // 3️⃣ Cari semua kemunculan CHAPTER I
  const chapterOneMatches = [...text.matchAll(/CHAPTER\s+I\b/gi)];

  let storyStartIndex = 0;

  if (chapterOneMatches.length >= 2) {
    // kemunculan kedua = awal story
    storyStartIndex = chapterOneMatches[1].index!;
  } else if (chapterOneMatches.length === 1) {
    storyStartIndex = chapterOneMatches[0].index!;
  }

  const storyText = text.slice(storyStartIndex);

  // 4️⃣ Ambil Preface kalau ada (antara PREFACE dan CHAPTER I asli)
  let preface: string | null = null;

  const prefaceMatch = text.match(/PREFACE\s+(.*?)\s+CHAPTER\s+I\b/i);
  if (prefaceMatch) {
    preface = prefaceMatch[1].trim();
  }

  // 5️⃣ Split semua chapter dari story
  const chapterRegex = /(CHAPTER\s+[IVXLCDM0-9]+\.?)/gi;
  const parts = storyText.split(chapterRegex);

  const chapters = [];

  for (let i = 1; i < parts.length; i += 2) {
    chapters.push({
      title: parts[i].trim(),
      content: parts[i + 1]?.trim() || "",
    });
  }

  return {
    meta: {
      title,
      author,
    },
    preface,
    chapters,
  };
}
