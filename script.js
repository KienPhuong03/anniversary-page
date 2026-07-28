"use strict";

/*
  Anniversary page interactions

  This script:
  1. Handles the subscription buttons
  2. Displays the selected response
  3. Prevents repeated clicking during animation
  4. Creates a small burst of floating hearts
*/

document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".renew-button");
  const response = document.querySelector("#response");
  const page = document.querySelector(".page");

  if (!buttons.length || !response) {
    console.warn(
      "Anniversary script could not find the renewal buttons or response element."
    );

    return;
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const message =
        button.dataset.response ||
        "Subscription successfully renewed 💗";

      showResponse(message);
      highlightSelectedButton(button);
      createHeartBurst(button);
    });
  });

  function showResponse(message) {
    response.classList.remove("visible");

    /*
      Restart the CSS transition even if the user clicks
      another button immediately.
    */
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        response.textContent = message;
        response.classList.add("visible");
      }, 100);
    });
  }

  function highlightSelectedButton(selectedButton) {
    buttons.forEach((button) => {
      button.classList.remove("selected");
      button.setAttribute("aria-pressed", "false");
    });

    selectedButton.classList.add("selected");
    selectedButton.setAttribute("aria-pressed", "true");
  }

  function createHeartBurst(button) {
    /*
      Skip decorative animation for users who prefer
      reduced motion.
    */
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const buttonRect = button.getBoundingClientRect();

    const startX =
      buttonRect.left +
      buttonRect.width / 2;

    const startY =
      buttonRect.top +
      buttonRect.height / 2;

    const heartCount = 12;

    for (let index = 0; index < heartCount; index += 1) {
      const heart = document.createElement("span");

      heart.className = "burst-heart";
      heart.textContent = index % 3 === 0 ? "💖" : "♥";

      /*
        These values are passed to CSS as custom properties.
      */
      const horizontalMovement =
        Math.random() * 180 - 90;

      const verticalMovement =
        -(Math.random() * 140 + 60);

      const rotation =
        Math.random() * 100 - 50;

      const delay =
        Math.random() * 120;

      const duration =
        Math.random() * 500 + 700;

      heart.style.left = `${startX}px`;
      heart.style.top = `${startY}px`;

      heart.style.setProperty(
        "--heart-x",
        `${horizontalMovement}px`
      );

      heart.style.setProperty(
        "--heart-y",
        `${verticalMovement}px`
      );

      heart.style.setProperty(
        "--heart-rotation",
        `${rotation}deg`
      );

      heart.style.setProperty(
        "--heart-delay",
        `${delay}ms`
      );

      heart.style.setProperty(
        "--heart-duration",
        `${duration}ms`
      );

      document.body.appendChild(heart);

      window.setTimeout(() => {
        heart.remove();
      }, delay + duration + 200);
    }
  }

  /*
    Optional entrance animation.

    The CSS class is added shortly after the page loads.
  */
  if (page) {
    window.requestAnimationFrame(() => {
      page.classList.add("page-loaded");
    });
  }
});