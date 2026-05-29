import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Intro, hasIntroPlayed } from "@/components/Intro";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { SelectedWork } from "@/components/SelectedWork";
import { BrosCaseStudy } from "@/components/BrosCaseStudy";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Cursor } from "@/components/Cursor";
import { SoundFx } from "@/components/SoundFx";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "puiyomi — Modern Brand Experiences" },
      {
        name: "description",
        content:
          "Independent creative direction at the intersection of web, motion and attention. Selected work, case studies and cinematic digital experiences by puiyomi.",
      },
      { property: "og:title", content: "puiyomi — Modern Brand Experiences" },
      {
        property: "og:description",
        content:
          "Web. Motion. Content. Digital experiences people actually remember.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  const [showIntro, setShowIntro] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const played = hasIntroPlayed();
    setShowIntro(!played);
    if (played) setReady(true);
    if (!played) {
      document.body.style.overflow = "hidden";
    }
  }, []);

  const finishIntro = () => {
    setShowIntro(false);
    setReady(true);
    document.body.style.overflow = "";
  };

  return (
    <div className="relative bg-background text-foreground grain">
      {showIntro && <Intro onDone={finishIntro} />}
      <SoundFx />
      <Cursor />
      <div
        style={{
          opacity: ready ? 1 : 0,
          transition: "opacity 800ms cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <Nav />
        <main>
          <Hero />
          <SelectedWork />
          <BrosCaseStudy />
          <About />
          <Contact />
        </main>
      </div>
    </div>
  );
}
