import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./app.css";

const App: React.FC = () => {
  const checkboxRef = useRef<HTMLInputElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fadeOverlayRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const checkbox = checkboxRef.current;
    const wrapper = wrapperRef.current;
    const video = videoRef.current;
    const fadeOverlay = fadeOverlayRef.current;

    if (!checkbox || !wrapper || !video || !fadeOverlay) return;

    const handleChange = () => {
      if (checkbox.checked) {
        wrapper.classList.add("clicked");
        document.body.classList.add("video-active");
        checkbox.disabled = true;

        setTimeout(() => {
          video.muted = false;
          video.volume = 1;
          video.play().catch(() => console.log("Autoplay prevented"));

          // Fade to black at 28s
          setTimeout(() => {
            fadeOverlay.classList.add("active");

            // Smooth audio fade-out
            const fadeDuration = 2000;
            const fadeInterval = 100;
            const fadeSteps = fadeDuration / fadeInterval;
            const fadeStep = video.volume / fadeSteps;

            const fadeAudio = setInterval(() => {
              if (video.volume - fadeStep > 0) {
                video.volume -= fadeStep;
              } else {
                video.volume = 0;
                clearInterval(fadeAudio);
              }
            }, fadeInterval);
          }, 28000);

          // Redirect after fade (at 30s)
          setTimeout(() => {
            navigate("/secondpart");
          }, 30000);
        }, 400);
      }
    };

    checkbox.addEventListener("change", handleChange);
    return () => checkbox.removeEventListener("change", handleChange);
  }, [navigate]);

  return (
    <div>
      {/* Content Section */}
      <section className="content">
        <h1>Your Story Begins Here</h1>
        <p>
          This is the opening part of your experience. Scroll down when you’re
          ready to continue.
        </p>
      </section>

      {/* Video Wrapper */}
      <div className="wrapper" ref={wrapperRef}>
        <input type="checkbox" id="videoToggle" ref={checkboxRef} />
        <div className="video">
          <video src="public/video.mp4" playsInline ref={videoRef}></video>
        </div>
        <div className="text">
          <span>Watch the video</span>
        </div>
      </div>

      {/* Fade Overlay */}
      <div id="fadeOverlay" ref={fadeOverlayRef}></div>
    </div>
  );
};

export default App;
