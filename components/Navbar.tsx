import { Socials } from "@/constants";
import Image from "next/image";
import React from "react";

const Navbar = () => {
  return (
    <div className="fixed top-0 z-[40] w-full h-[100px] bg-transparent flex justify-between items-center px-10 md:px-20">
      <div className="flex flex-row gap-3 items-center">
        <div className="relative">
        <Image
            src="/adam.png"
            alt="logo"
            width={75}
            height={75}
            sizes="75px"
            className="rounded-full object-cover"
          />
        </div>
        <h1 className="text-white text-[25px] font-semibold">
          Adam{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-red-500">
            {" "}
            Daa{" "}
          </span>
        </h1>
      </div>

      <div className="flex flex-row gap-5 mb-2">
        {Socials.map((social) => (
          <a href={social.url} key={social.name} target="_blank" rel="noopener noreferrer" className="inline-block">
          <Image
            src={social.src}
            alt={social.name}
            width={35}
            height={35}
          />
        </a>
        ))}
      </div>
    </div>
  );
};

export default Navbar;