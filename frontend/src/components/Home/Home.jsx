import React, { useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import cameraImage from "../../assets/vintagecamera.png";
import filmRoll from "../../assets/roll.png";

import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  const heroRef = useRef(null);
  const cameraRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const camera = cameraRef.current;

    if (!hero || !camera) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    if (reduceMotion.matches || !finePointer.matches) {
      return;
    }

    let frameId = null;

    let targetX = 0;
    let targetY = 0;

    let currentX = 0;
    let currentY = 0;

    const animate = () => {
      currentX += (targetX - currentX) * 0.07;
      currentY += (targetY - currentY) * 0.07;

      camera.style.transform = `
        translate3d(${currentX}px, ${currentY}px, 0)
        rotateY(${currentX * 0.08}deg)
        rotateX(${-currentY * 0.08}deg)
      `;

      if (
        Math.abs(targetX - currentX) > 0.1 ||
        Math.abs(targetY - currentY) > 0.1
      ) {
        frameId = requestAnimationFrame(animate);
      } else {
        frameId = null;
      }
    };

    const requestAnimation = () => {
      if (frameId === null) {
        frameId = requestAnimationFrame(animate);
      }
    };

    const handleMouseMove = (event) => {
      const rect = hero.getBoundingClientRect();

      const mouseX =
        (event.clientX - rect.left) / rect.width;

      const mouseY =
        (event.clientY - rect.top) / rect.height;

      // Camera moves opposite to cursor
      targetX = (0.5 - mouseX) * 40;
      targetY = (0.5 - mouseY) * 30;

      requestAnimation();
    };

    const handleMouseLeave = () => {
      targetX = 0;
      targetY = 0;

      requestAnimation();
    };

    hero.addEventListener("mousemove", handleMouseMove);
    hero.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      hero.removeEventListener("mousemove", handleMouseMove);
      hero.removeEventListener("mouseleave", handleMouseLeave);

      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <div className="hero-container" ref={heroRef}>

      {/* Existing grid background */}
      <div className="grid-background"></div>

      {/* Existing gradient overlay */}
      <div className="right-overlay"></div>

      {/* NEW: Vintage film roll */}
    <div className="film-roll-layer" aria-hidden="true">
      <img
        src={filmRoll}
        alt=""
        className="film-roll-image"
        draggable="false"
      />
    </div>

      {/* Animated Camera Background */}
      <div className="camera-layer" aria-hidden="true">
        <img
          ref={cameraRef}
          src={cameraImage}
          alt=""
          className="camera-image"
          draggable="false"
        />
      </div>

      {/* Existing Main Content */}
      <div className="center-content">

        <div className="top-label">
          MUMBAI · INDIA · EST. 2024
        </div>

        <h1 className="main-title">
          NEHA GAWDE
        </h1>

        <div className="divider"></div>

        <div className="subtitle">
          ARCHITECTURAL PHOTOGRAPHER
        </div>

        <div className="button-group">

          <button
            className="primary-btn"
            onClick={() => navigate("/gallery")}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "#4a3e38")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "#2c2420")
            }
          >
            View Portfolio
          </button>

          <button
            className="secondary-btn"
            onClick={() => navigate("/contact")}
          >
            Get In Touch
          </button>

        </div>
      </div>
    </div>
  );
};

export default Home;