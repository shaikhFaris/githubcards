import SearchCmp from "./SearchCmp";

export default function Search() {
  return (
    <div className=" flex justify-center items-center min-h-screen">
      <div className="w-full md:w-2/3">
        <h1 className="text-5xl md:text-7xl text-center">
          Get your <span className="text-[#b6b9fc]">Github</span> card and{" "}
          <span className="text-[#b6b9fc]">Flex</span> on your friends
        </h1>
        <SearchCmp />
      </div>
    </div>
  );
}
