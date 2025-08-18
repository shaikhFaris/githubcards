"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchCmp() {
  const [username, setUsername] = useState<string>("");
  const router = useRouter();
  return (
    <form
      className="flex border w-11/12 md:w-2/3 mx-auto rounded-full items-center gap-3 mt-5 md:mt-10 justify-between"
      onSubmit={(e) => {
        e.preventDefault();
        if (!username) return;
        console.log("route");

        router.push(`/${username}`);
      }}
    >
      <input
        type="text"
        className="w-3/5 md:w-2/3 py-2 md:py-3 px-5 outline-none"
        placeholder="Enter your github username"
        onChange={(e) => setUsername(e.target.value)}
      />
      <button
        className="bg-[var(--foreground)] text-[var(--background)] font-black text-lg w-1/4 py-2 md:py-3 rounded-full"
        type="submit"
      >
        Submit
      </button>
    </form>
  );
}
