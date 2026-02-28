import { AiOutlineHome, AiOutlineFileSearch } from "react-icons/ai";
import { cn } from "./util";
import React from "react";

export interface ISide {
  title: string;
  link: string;
  icon: (value?: string) => React.ReactNode;
  group?: string | any;
}

export const SIDE_MENU: ISide[] = [
  {
    title: "Home",
    link: "/",
    icon: (color?: string) => <AiOutlineHome size={17} className={cn(color)} />,
    group: "Menu",
  },
  {
    title: "Explore",
    link: "/explore",
    icon: (color?: string) => (
      <AiOutlineFileSearch size={17} className={cn(color)} />
    ),
    group: "Menu",
  },
];
