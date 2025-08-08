import HeroSection from "@/components/heroSection/HeroSection";
import { JSX } from "react";

export default async function Home(): Promise<JSX.Element> {
  return (
    // <div className="bg-black h-screen w-full text-white">

    <HeroSection />
    // </div>
  );
}
