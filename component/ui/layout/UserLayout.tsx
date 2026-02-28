"use client";
import React, { Suspense, useState } from "react";
import Sidebar from "../bar/sidebar";
import Footbar from "../bar/footbar";
import { cn } from "@/lib/util";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isCollapse, setIsCollapse] = useState<boolean>(false);

  return (
    <div className="overflow-y-auto relative w-full h-full">
      <Suspense>
        <Sidebar collapse={isCollapse} setCollapse={setIsCollapse} />
      </Suspense>
      {/* <Navbar/> */}
      <div
        className={cn(
          "flex flex-col gap-6 lg:ml-[85px] transition-all duration-300",
          !isCollapse && "lg:ml-[250px]",
        )}
      >
        {children}
        <Footbar collapse={isCollapse} />
      </div>
    </div>
  );
}
