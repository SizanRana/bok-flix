/* eslint-disable @next/next/no-img-element */
"use client";

import { useGetImageGradientBgCSS } from "@/hooks/useGetImageGradientBgCSS";
import React from "react";
import { twMerge } from "tailwind-merge";
import FullPageLoadingScreen from "../loading/FullPageLoadingScreen";

const imageUrl = "/test4.jpg";

const HeroSection: React.FC = () => {
  const { gradient, isLoading } = useGetImageGradientBgCSS(imageUrl);

  if (isLoading) {
    return <FullPageLoadingScreen />;
  }

  return (
    <div
      className={twMerge(
        "h-screen w-screen flex justify-between",
        // "bg-gradient-to-r "
        `bg-gradient-to-r ${gradient}`
        // gradientClass
      )}
    >
      <div className="w-full"></div>

      <img
        src={imageUrl}
        alt="A descriptive alt text for the image"
        style={{ objectFit: "contain" }}
        className=""
      />
    </div>

    // <div
    //   className={twMerge(
    //     "flex items-center justify-between h-screen w-full",
    //     gradientClass
    //   )}
    // >
    //   {/* <div className={twMerge("w-full h-screen relative ", gradientClass)}>

    //   </div> */}
    // </div>
  );
};

export default HeroSection;
