import { useEffect, useState } from "react";
import { useGetImageColors } from "./useGetImageColors";
import { FinalColor } from "extract-colors/lib/types/Color";

export function useGetImageGradientBgCSS(cimageUrl: string): {
  gradient: string;
  isLoading: boolean;
} {
  const [gradient, setGradient] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { colors, isLoading: loading } = useGetImageColors(cimageUrl);

  const getLightness = (color: FinalColor): number => {
    const { red, green, blue } = color;
    return (Math.max(red, green, blue) + Math.min(red, green, blue)) / 2;
  };

  useEffect(() => {
    if (!colors.length || loading) {
      return;
    }

    setIsLoading(true);

    const nonWhiteColors = colors.filter(
      (color) => color.hex.toLowerCase() !== "#ffffff"
    );

    nonWhiteColors.sort((a, b) => b.area - a.area);

    const fallbackDark = "#1a180a";
    const fallbackMid = "#725d1a";
    const fallbackLight = "#cbcebb";

    const sortedByLightness = [...nonWhiteColors].sort(
      (a, b) => getLightness(a) - getLightness(b)
    );

    const fromColor = sortedByLightness[0]?.hex || fallbackDark; // darkest → left
    const toColor =
      sortedByLightness[sortedByLightness.length - 1]?.hex || fallbackLight; // lightest → right

    // Choose the most dominant color for via (based on area)
    const viaColor =
      nonWhiteColors.sort((a, b) => b.area - a.area)[0]?.hex || fallbackMid;

    const gradientCSS = `from-[${fromColor}] via-[${viaColor}] to-[${toColor}]`;

    setGradient(gradientCSS);

    setIsLoading(false);
  }, [colors, loading]);

  return { gradient, isLoading };
}
