import { IoIosArrowBack } from "react-icons/io";
import { FaXTwitter } from "react-icons/fa6";
import Link from "next/link";

export default function Navbar() {
  return (
    <div className="absolute w-11/12 text-xl flex justify-between items-center top-3 left-1/2 -translate-x-1/2 z-40">
      <Link href={"/"}>
        <IoIosArrowBack className="text-2xl" />
      </Link>
      <a href="https://x.com/faris_shaikh247" target="_blank">
        <FaXTwitter />
      </a>
    </div>
  );
}
