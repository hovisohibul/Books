import { ENDP } from "@/config/endpoint";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import React, { Suspense } from "react";
import AuthorIndex from "./module";
import DetailAuthor from "./module/DetailAuthor";

export default async function page({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;

  const queryClient = new QueryClient();

  await Promise.all([
    queryClient.prefetchQuery({
      queryKey: ["authors"],
      queryFn: () => ENDP.author.get(),
    }),
    queryClient.prefetchQuery({
      queryKey: ["author", slug?.[0] as string],
      queryFn: () => ENDP.author.getBydId(slug?.[0] as string),
    }),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className="p-5">
        {slug?.[0] ? (
          <DetailAuthor slug={slug?.[0] as string} />
        ) : (
          <Suspense>
            <AuthorIndex />
          </Suspense>
        )}
      </div>
    </HydrationBoundary>
  );
}
