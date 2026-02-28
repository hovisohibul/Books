import { cn } from "@/lib/util";
import { AnimatePresence, motion } from "motion/react";
import React, { Dispatch, SetStateAction, useMemo } from "react";
import { useMediaQuery } from "react-responsive";
import style from "@/style/component/sidebar.module.css";
import ImageComponent from "@/component/shared/image";
import { Logo } from "@/lib/image";
import Search from "@/component/shared/filter/Search";
import { ISide, SIDE_MENU } from "@/lib/sidebar";
import SideMenu from "./SideMenu";
import { RiArrowRightWideLine } from "react-icons/ri";

interface ISidebar {
  collapse: boolean;
  setCollapse: Dispatch<SetStateAction<boolean>>;
}

type SidebarMenu =
  | { type: "group"; label: string }
  | { type: "item"; data: ISide };

export default function Sidebar({ collapse, setCollapse }: ISidebar) {
  const isMobile = useMediaQuery({ query: "(max-width: 888px)" });

  const sidebarList: SidebarMenu[] = useMemo(() => {
    const result: SidebarMenu[] = [];
    const grouped = new Map<string, ISide[]>();

    SIDE_MENU.forEach((item) => {
      if (item.group) {
        if (!grouped.has(item.group)) {
          grouped.set(item.group, []);
        }

        grouped.get(item.group)!.push(item);
      } else {
        result.push({ type: "item", data: item });
      }
    });

    grouped.forEach((items, groupName) => {
      result.push({ type: "group", label: groupName });
      items.forEach((item) => {
        result.push({ type: "item", data: item });
      });
    });

    return result;
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          initial={false}
          animate={
            isMobile
              ? { x: collapse ? 0 : -250 }
              : { width: collapse ? 85 : 250 }
          }
          exit={isMobile ? { x: -300 } : { x: -300 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className={cn(style.sidebar)}
        >
          <div
            className="p-1 absolute -right-5 top-6 z-[40] bg-white shadow-lg rounded-lg cursor-pointer"
            onClick={() => setCollapse(!collapse)}
          >
            <RiArrowRightWideLine
              className={cn(
                "transition-transform duration-500 rotate-180 ",
                collapse && "rotate-0",
              )}
            />
          </div>
          <div className="w-full relative flex flex-col gap-3">
            <div className="flex items-center p-3 gap-2">
              <ImageComponent
                src={Logo}
                alt="logo"
                size={400}
                contentClass="w-[50px] shrink-0"
              />
              <AnimatePresence>
                {(!collapse || isMobile) && (
                  <motion.p
                    key={"paragraph"}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="text-[24px] text-blue-700 whitespace-nowrap"
                  >
                    Poreads
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
            <div className="px-3">
              <Search isTitle />
            </div>
            <div className="h-[calc(89.3vh-90px)] flex flex-col justify-between">
              <SideMenu
                sidebarList={sidebarList}
                collapse={collapse}
                isMobile={isMobile}
              />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </>
  );
}
