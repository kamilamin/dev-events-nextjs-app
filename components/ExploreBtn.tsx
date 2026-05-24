"use client";
import Image from "next/image";
import React from "react";

const ExploreBtn = () => {
  return (
    <button
      type="button"
      id="explore-btn"
      className="mt-7 mx-auto"
      onClick={() => console.log("Explore button clicked!")}
    >
      <a href="#events">
        Explore Button
        <Image src="/icons/arrow-down.svg" alt="explore-btn-icon" width={24} height={24} />
        </a>
    </button>
  );
};

export default ExploreBtn;
