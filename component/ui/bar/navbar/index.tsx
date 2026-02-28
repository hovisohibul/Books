"use client";
import Button from "@/component/shared/button";
import { LIST_NAVBAR } from "@/lib/content";
import Link from "next/link";
import React from "react";
import { AnimatePresence, motion } from "motion/react";
import ImageComponent from "@/component/shared/image";
import { Logo } from "@/lib/image";

export default function Navbar() {
  return (
    <div className="border w-full p-4 border-neutral-400 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Button className="p-0">
          <ImageComponent
            src={Logo}
            alt="logo"
            size={400}
            contentClass="w-[100px]"
          />
        </Button>
        <AnimatePresence mode="wait">
          <div className="flex gap-2">
            {LIST_NAVBAR.map((item, index) => (
              <Link key={index} href={item.link}>
                <motion.button
                  whileHover={{
                    y: -3,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 10,
                  }}
                  className="text-[14px] cursor-pointer hover:text-blue-400"
                >
                  {item.name}
                </motion.button>
              </Link>
            ))}
          </div>
        </AnimatePresence>
      </div>
      <div className="flex items-center gap-3">
        <Button className="text-[14px]">Log In</Button>
        <Button className="bg-blue-400 text-white text-[14px]">Sign Up</Button>
      </div>
    </div>
  );
}
