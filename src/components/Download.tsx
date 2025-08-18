"use client";

import * as htmlToImage from "html-to-image";
import { toPng } from "html-to-image";

const handleDownload = async () => {
  const node = document.getElementById("github-card");
  if (!node) return;
  try {
    const imgURL = await htmlToImage.toPng(node);
    const link = document.createElement("a");
    link.download = "github-card.png";
    link.href = imgURL;
    link.click();
  } catch (error) {
    console.log(error);
  }
};

export default function Download() {
  return (
    <button
      onClick={handleDownload}
      className="border rounded-md text-xl hover:scale-x-105 duration-150 px-5 py-2"
    >
      Download as png
    </button>
  );
}
