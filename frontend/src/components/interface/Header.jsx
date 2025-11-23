import React from "react";
import { IoLogoReact } from "react-icons/io5";

const Header = () => {
  return (
    <div className=" p-2 flex align-items-center gap-2 ">
      <IoLogoReact className="text-3xl" />
      <p className="font-bold text-lg">Pipeline AI</p>
    </div>
  );
};

export default Header;
