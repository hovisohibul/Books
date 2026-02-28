import { ENDP } from "@/config/endpoint";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import React, { Suspense } from "react";
import CategoryIndex from "./module";
import Category from "./module/categoryid";

export default async function page({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;

  const queryClient = new QueryClient();

  await Promise.all([
    queryClient.prefetchQuery({
      queryKey: ["collectives"],
      queryFn: () => ENDP.collective.get(),
    }),
    queryClient.prefetchQuery({
      queryKey: ["collective", slug?.[0] as string],
      queryFn: () => ENDP.collective.getById(String(slug?.[0])),
    }),
  ]);

  console.log(slug, "Cek Slug");

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className="p-5">
        {slug?.[0] ? (
          <Category slug={slug?.[0] as string} />
        ) : (
          <Suspense>
            <CategoryIndex />
          </Suspense>
        )}
      </div>
    </HydrationBoundary>
  );
}
