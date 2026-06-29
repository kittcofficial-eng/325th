import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { MilestoneIntro } from "@/components/milestone-intro";
import { RegistrationForm } from "@/components/registration-form";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KIT Toastmasters — 325th Meeting" },
      { name: "description", content: "Join KIT Toastmasters for Meeting #325 — a milestone celebration of leadership, voice, and community. Where Leaders Are Made." },
      { property: "og:title", content: "KIT Toastmasters — 325th Meeting" },
      { property: "og:description", content: "A milestone celebration of leadership, voice, and community. Reserve your seat." },
    ],
  }),
  component: Index,
});

function Index() {
  const [introDone, setIntroDone] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Attempt autoplay immediately
    video.play().catch((err) => {
      console.warn("Autoplay prevented by browser policy. Waiting for user interaction.", err);
    });

    // Fallback: play video on any click or touch gesture
    const handleInteraction = () => {
      if (video.paused && !introDone) {
        video.play().catch((err) => {
          console.warn("Interaction play failed:", err);
        });
      }
    };

    window.addEventListener("click", handleInteraction);
    window.addEventListener("touchstart", handleInteraction);

    return () => {
      window.removeEventListener("click", handleInteraction);
      window.removeEventListener("touchstart", handleInteraction);
    };
  }, [introDone]);

  // Pause the video to save system resources after it fades out
  useEffect(() => {
    if (introDone && videoRef.current) {
      const timer = setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.pause();
        }
      }, 1000); // Wait for the 1s fade-out animation to finish
      return () => clearTimeout(timer);
    }
  }, [introDone]);

  return (
    <main className="relative min-h-screen font-sans text-stone-900 overflow-x-hidden">
      {/* Background Video Container with inline styles to guarantee rendering */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          zIndex: 0,
          overflow: "hidden",
          backgroundColor: "#FAF9F7",
          pointerEvents: "none",
        }}
      >
        <video
          ref={videoRef}
          src="/background.mp4"
          autoPlay
          muted
          loop
          playsInline
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: introDone ? 0 : 0.8,
            transition: "opacity 1000ms ease-in-out",
          }}
        />
        {/* Color overlay blending according to active page state */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: !introDone
              ? "linear-gradient(to top, rgba(0,0,0,0.9), rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.85)), rgba(119,36,50,0.2)"
              : "#FAF9F7",
            opacity: 1,
            transition: "all 1000ms ease-in-out",
          }}
        />
      </div>

      {!introDone && <MilestoneIntro onComplete={() => setIntroDone(true)} />}
      <div
        aria-hidden={!introDone}
        tabIndex={introDone ? undefined : -1}
        className={`relative z-10 transition-all duration-1000 ${
          introDone ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-4"
        }`}
      >
        <RegistrationForm />
      </div>
    </main>
  );
}
