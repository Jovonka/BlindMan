import React, { useEffect, useRef } from "react";
import "./SecondPart.css";

const SecondPart: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    const text = textRef.current;

    if (!video || !container || !text) return;

    // autoplay setup
    video.load();
    video.currentTime = 0;
    video.play().catch(() => console.log("Autoplay blocked until user click"));

    // 🎬 Fade background from black → white
    setTimeout(() => {
      document.body.style.backgroundColor = "rgb(255, 255, 255)";
    }, 400);

    // 🟡 Move + shrink video
    setTimeout(() => {
      container.classList.add("move-left");
    }, 800);

    // ✨ Fade in text
    setTimeout(() => {
      text.classList.add("visible");
    }, 2000);

    // 🎧 Toggle mute / play on click
    let firstClick = true;
    const handleClick = () => {
      if (firstClick) {
        video.muted = false;
        video.play();
        firstClick = false;
        return;
      }
      video.paused ? video.play() : video.pause();
    };

    video.addEventListener("click", handleClick);

    return () => video.removeEventListener("click", handleClick);
  }, []);

  return (
    <div className="wrapper">
      <div className="video-container" ref={containerRef}>
        <video
          ref={videoRef}
          src="/second.mp4"
          playsInline
          muted
          autoPlay
          loop
        ></video>
      </div>

      <div className="text-container" ref={textRef}>
        <h2>Through the Stillness</h2>
        <p>
          As the world shifts and moves, there’s a quiet space that waits — where
          time slows, and meaning breathes. You don’t need to rush. Just stay.
          Listen.
        </p>
        <p>
          There’s a rhythm hidden in the silence, a heartbeat that hums beneath
          the surface of noise. You’ll only hear it when you stop searching for
          sound.
        </p>
        <p>
          Let your thoughts settle like dust in sunlight. The moment you stop
          chasing, clarity begins to rise.
        </p>
        <p>
          The world will spin, and yet — here, it feels still. That stillness is
          not empty. It’s full of presence.
        </p>
        <p>
          Every pause holds weight. Every breath carries meaning. You are not
          behind. You are exactly where you need to be.
        </p>
        <p>
          Keep scrolling. Keep breathing. Let the stillness teach you something
          that movement never could.
        </p>
        <p>
          In stillness, there is strength. In silence, there is truth. And in
          this quiet, you begin to hear the sound of grace.
        </p>
        <p>
          The story isn’t finished. It’s only unfolding — softly, patiently, like
          light returning after a long night.
        </p>
      </div>
    </div>
  );
};

export default SecondPart;
