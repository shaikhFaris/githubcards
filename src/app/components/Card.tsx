import { FaGithub, FaHeart } from "react-icons/fa";

export default function Card() {
  return (
    <div className="w-[400px] text-shadow-lg relative p-3 bg-black rounded-md shadow-zinc-900 shadow-2xl h-[450px]">
      <div
        className="absolute top-0 left-0 h-full w-full"
        style={{
          background: "url(/mask.svg)",
          backgroundSize: "cover",
        }}
      ></div>
      <div className="flex items-center text-[var(--secondary)] justify-between">
        <div>
          <FaGithub className="text-lg" />
        </div>
        <p className="text-sm">@farisshaikh</p>
      </div>
      <div className="mt-20 flex flex-col items-center justify-center">
        <h3 className="z-20 text-center text-4xl">shaikhFaris</h3>
        <p className="text-[var(--secondary)]">nothing.sh</p>
      </div>
      <div className="mt-10 text-xl justify-around flex">
        <ul className="flex flex-col z-20 items-start">
          <li>followers: xxx</li>
          <li>following: xxx</li>
          <li>PR's: xxx</li>
        </ul>
        <ul className="flex flex-col z-20 items-start">
          <li>repos: xxx</li>
          <li>stars: xxx</li>
          <li>commits: xxx</li>
        </ul>
      </div>
      <h1 className="mt-10 text-center">Github Wizard</h1>
      <p className="absolute left-3 text-xs text-[var(--secondary)] bottom-3">
        Built with{" "}
        <span>
          <FaHeart className="inline" />
        </span>{" "}
        by Faris
      </p>
    </div>
  );
}
