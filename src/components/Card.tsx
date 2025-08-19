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
        <p className="text-[var(--secondary)] text-center w-[70%]">
          {cardData.bio.length <= 85
            ? cardData.bio
            : cardData.bio.substring(0, 85) + "..."}
        </p>
      </div>
      <div className="mt-8 text-xl text-[#b6b9fc] gap-20 justify-center flex">
        <ul className="flex flex-col z-20 items-start">
          <li>followers: {cardData.followers}</li>
          <li>following: {cardData.following}</li>
          <li>
            company:{" "}
            {cardData.company.length <= 10
              ? cardData.company
              : cardData.company.substring(0, 10) + "..."}
          </li>
        </ul>
        <ul className="flex flex-col z-20 items-start">
          <li>repos: {cardData.repos}</li>
          <li>stars: {cardData.stars}</li>
          <li>gists: {cardData.gists}</li>
        </ul>
      </div>
      <h1 className="mt-8 text-center">Github Wizard</h1>
      <p className="absolute left-3 text-[10px] text-[var(--secondary)] bottom-3">
        62 79 20 66 61 72 69 73
      </p>
    </div>
  );
}
