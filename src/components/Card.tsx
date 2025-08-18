import { FaGithub, FaHeart } from "react-icons/fa";
import { CardDetails } from "../app/[username]/page";

export default function Card({ cardData }: { cardData: CardDetails }) {
  return (
    <div
      className="w-[400px] pointer-events-none text-shadow-lg relative p-3 bg-black shadow-zinc-900 shadow-2xl h-[450px]"
      id="github-card"
    >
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
        <p className="text-sm">@{cardData.twt_username}</p>
      </div>
      <div className="mt-20 flex flex-col items-center justify-center">
        <h3 className="z-20 text-center text-4xl">{cardData.username}</h3>
        <p className="text-[var(--secondary)]">{cardData.bio}</p>
      </div>
      <div className="mt-8 text-xl text-[#b6b9fc] gap-20 justify-center flex">
        <ul className="flex flex-col z-20 items-start">
          <li>followers: {cardData.followers}</li>
          <li>following: {cardData.following}</li>
          <li>company: {cardData.company}</li>
        </ul>
        <ul className="flex flex-col z-20 items-start">
          <li>repos: {cardData.repos}</li>
          <li>stars: {cardData.stars}</li>
          <li>gists: {cardData.gists}</li>
        </ul>
      </div>
      <h1 className="mt-8 text-center">Github Wizard</h1>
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
