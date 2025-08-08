import { extractColors } from "extract-colors";
import { FinalColor } from "extract-colors/lib/types/Color";
import { useEffect, useState } from "react";

export function useGetImageColors(imgUrl: string): {
  colors: FinalColor[];
  isLoading: boolean;
} {
  const [colors, setColors] = useState<FinalColor[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    extractColors(imgUrl)
      .then((clr) => {
        setColors(clr);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [imgUrl]);

  return {
    colors,
    isLoading,
  };
}
