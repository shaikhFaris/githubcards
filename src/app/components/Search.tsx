export default function Search() {
  return (
    <div className=" flex justify-center items-center min-h-screen">
      <div className="w-2/3 ">
        <h1 className="lg:text-7xl text-center">
          Get your <span className="text-[#b6b9fc]">Github</span> card and{" "}
          <span className="text-[#b6b9fc]">Flex</span> on your friends
        </h1>
        <div className="flex border w-2/3 mx-auto rounded-full items-center gap-3 mt-10 justify-between">
          <input
            type="text"
            className=" w-2/3 py-3 px-5 outline-none"
            placeholder="Enter your github username"
          />
          <button className="bg-[var(--foreground)] text-[var(--background)] font-black text-lg w-1/4 py-3 rounded-full">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
