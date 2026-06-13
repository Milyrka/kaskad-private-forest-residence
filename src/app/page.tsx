"use client";

import { useEffect, useState } from "react";
import { useFramePreloader } from "@/hooks/useFramePreloader";
import LoadingScreen from "@/components/LoadingScreen";
import CanvasSequence from "@/components/CanvasSequence";
import ContentSections from "@/components/ContentSections";

export default function Home() {
  const { frames, progress, loaded } = useFramePreloader();
  const [hideLoader, setHideLoader] = useState(false);

  useEffect(() => {
    if (loaded) {
      // Small delay so the bar visually completes at 100% before fading
      const t = setTimeout(() => setHideLoader(true), 600);
      return () => clearTimeout(t);
    }
  }, [loaded]);

  return (
    <>
      <LoadingScreen progress={progress} hidden={hideLoader} />
      {loaded && (
        <main>
          <CanvasSequence frames={frames} />
          <ContentSections />
        </main>
      )}
    </>
  );
}
