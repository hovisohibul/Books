import React from "react";

export default async function page({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const {} = await params;

  return <div>page</div>;
}
