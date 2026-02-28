import ImageComponent from "@/component/shared/image";
import { ISide } from "@/lib/sidebar";
import Link from "next/link";
import React, { useState } from "react";
import SideUser from "./SideUser";

type SidebarMenu =
  | { type: "group"; label: string }
  | { type: "item"; data: ISide };

export default function SideMenu({
  sidebarList,
  collapse,
  isMobile,
}: {
  sidebarList: SidebarMenu[];
  isMobile: boolean;
  collapse: boolean;
}) {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <>
      <div className="px-4 flex flex-col gap-3">
        {sidebarList.map((entry, index) => {
          if (entry.type === "group") {
            return (
              <p
                key={`group-${index}`}
                className="font-semibold text-neutral-400"
              >
                {entry.label}
              </p>
            );
          }

          const item = entry.data;

          return (
            <Link
              key={`item-${index}`}
              href={item.link}
              className="flex items-center gap-3 group hover:bg-blue-400 py-1 px-3 rounded-lg whitespace-nowrap"
            >
              {typeof item.icon === "function" &&
                item.icon("group-hover:text-white shrink-0")}
              {(!collapse || isMobile) && (
                <p className="text-[14px] font-medium group-hover:text-white">
                  {item.title}
                </p>
              )}
            </Link>
          );
        })}
      </div>
      <SideUser
        open={isOpen}
        setOpen={setIsOpen}
        buttonClass="py-2 px-4 flex items-center gap-3 w-full border-t border-neutral-300"
        buttonChild={
          <>
            <ImageComponent
              src={""}
              alt=""
              size={400}
              contentClass="rounded-full w-12 h-12 border border-neutral-200 shrink-0"
            />
            {(!collapse || isMobile) && (
              <p className="font-medium text-[14px] whitespace-nowrap truncate">
                Hovi Sohibul Wafa
              </p>
            )}
          </>
        }
      >
        <>
          <div>Switch</div>
          <div>Profile</div>
          <div className="whitespace-nowrap">Sign Out</div>
        </>
      </SideUser>
    </>
  );
}
