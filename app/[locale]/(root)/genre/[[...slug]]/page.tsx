import { ENDP } from "@/config/endpoint";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import React, { Suspense } from "react";
import GenreIndex from "./module";
import DetailGenre from "./module/DetailGenre";

export default async function page({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;

  const queryClient = new QueryClient();

  await Promise.all([
    queryClient.prefetchQuery({
      queryKey: ["genres"],
      queryFn: () => ENDP.genre.get(),
    }),
    queryClient.prefetchQuery({
      queryKey: ["genre", slug?.[0]],
      queryFn: () => ENDP.genre.getById(slug?.[0] as string),
    }),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className="p-5">
        {slug?.[0] ? (
          <DetailGenre slug={slug?.[0] as string} />
        ) : (
          <Suspense>
            <GenreIndex />
          </Suspense>
        )}
      </div>
    </HydrationBoundary>
  );
}
