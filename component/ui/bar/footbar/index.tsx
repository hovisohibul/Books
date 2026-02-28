import ImageComponent from "@/component/shared/image";
import { FOOTBAR_LIST } from "@/lib/content";
import { Logo } from "@/lib/image";
import { cn } from "@/lib/util";
import Link from "next/link";
import { FaInstagram, FaXTwitter, FaYoutube } from "react-icons/fa6";

interface IFootbar {
  collapse: boolean;
}

export default function Footbar({ collapse }: IFootbar) {
  return (
    <div
      className={cn(
        "bg-white w-full px-6 py-8 flex flex-col gap-3 transition-all duration-300",
        // !collapse && 'lg:ml-[240px]'
      )}
    >
      <div className="flex sm:flex-row sm:justify-between flex-col gap-2">
        <div className="flex flex-col gap-5">
          <ImageComponent
            src={Logo}
            alt="logo"
            size={400}
            contentClass="w-[40px]"
          />
          <div className="flex flex-col gap-3">
            <p className="text-[12px] text-neutral-500">Follow Us</p>
            <div className="flex items-center gap-2">
              <FaYoutube />
              <FaXTwitter />
              <FaInstagram />
            </div>
          </div>
        </div>
        <div className="flex sm:justify-start justify-center gap-10">
          {FOOTBAR_LIST.map((item, index) => (
            <div key={index} className="flex flex-col gap-3">
              <h3 className="text-[16px] font-medium">{item.title}</h3>
              <div className="flex flex-col gap-4">
                {item.children.map((itm, idx) => (
                  <Link
                    key={idx}
                    href={itm.link}
                    className="hover:text-blue-500 text-neutral-300"
                  >
                    {itm.title}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
