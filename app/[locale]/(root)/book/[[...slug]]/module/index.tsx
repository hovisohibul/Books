"use client";
import React from "react";
import Information from "./information";
import TextRead from "./text";

export default function BookDetail({ slug }: { slug?: string[] }) {
  console.log(slug, "Cek Slug");
  return (
    <>
      {slug?.[1] ? (
        <TextRead slug={slug?.[0] as string} />
      ) : (
        <Information slug={slug?.[0] as string} />
      )}
    </>
  );
}
