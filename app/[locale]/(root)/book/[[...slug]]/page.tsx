import React from "react";
import BookDetail from "./module";

export default async function page({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;

  return (
    <div className="p-5">
      <BookDetail slug={slug} />
    </div>
  );
}
