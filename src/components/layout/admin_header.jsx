import React from "react";
import Link from "next/link";
import Logoutbutton from "../ui/logoutbutton";

const Header = () => {
  return (
    <header className="shadow-lg h-15 w-full p-8 flex items-center justify-between">
      <h1 className="font-extrabold text-2xl">Logo</h1>
      <ul className="flex gap-5 font-normal text-lg flex-1 justify-center">
        <Link href={"/"}>
          <li>Home</li>
        </Link>
        <Link href={"/addProduct"}>
          <li>Add new Product</li>
        </Link>
      </ul>
      <div className="flex gap-2 max-md:hidden  text-lg font-semibold items-center">
        <Logoutbutton/>
      </div>
    </header>
  );
};

export default Header;
