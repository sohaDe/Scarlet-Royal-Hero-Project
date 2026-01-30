const navbarCollapse = document.getElementById("navbarNav");

navbarCollapse.addEventListener("show.bs.collapse", () =>
  document.body.classList.add("menu-open"),
);
navbarCollapse.addEventListener("hide.bs.collapse", () =>
  document.body.classList.remove("menu-open"),
);

document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  const tl = gsap.timeline({ defaults: { ease: "power4.out", duration: 1.2 } });

  tl.from(".navbar-brand", { x: -50, opacity: 0 })
    .from(".nav-item", { x: 30, opacity: 0, stagger: 0.1 }, "-=0.8")
    .from(
      ".lang-switch, .lang-icon",
      { scale: 0, opacity: 0, ease: "back.out(1.7)" },
      "-=0.5",
    )
    .from(
      ".main-title span",
      { y: 60, opacity: 0, duration: 1.2, ease: "power3.out", stagger: 0.25 },
      "-=1",
    )
    .from(
      ".number-section div",
      { y: 40, opacity: 0, stagger: 0.2, duration: 1 },
      "-=0.8",
    )
    .from(".description-text", { x: -30, opacity: 0, duration: 1 }, "-=0.6")
    .from(
      ".number-section2 button",
      { scale: 0.8, opacity: 0, duration: 0.8, ease: "back.out(1.7)" },
      "-=0.5",
    );

  const counters = document.querySelectorAll(".number-section h1");
  counters.forEach((counter) => {
    const finalValue = parseInt(counter.innerText.replace(/[^\d]/g, "")) || 0;
    tl.fromTo(
      counter,
      { textContent: 0 },
      {
        textContent: finalValue,
        duration: 2,
        ease: "power2.out",
        snap: { textContent: 1 },
        onUpdate: function () {
          counter.innerText = Math.floor(this.targets()[0].textContent) + "+";
        },
      },
      "startCounters",
    );
  });

  tl.from(
    ".image-pill, .image-pill-outline, .stats-pill",
    {
      y: 250,
      opacity: 0,
      stagger: 0.15,
      duration: 2.5,
      ease: "elastic.out(1.1, 0.6)",
    },
    "-=1.3",
  );

  const circleCounters = document.querySelectorAll(".circle-stat h4");

  circleCounters.forEach((counter) => {
    const targetText = counter.innerText;
    const targetValue = parseInt(targetText.replace(/[^\d]/g, "")) || 0;
    const targetSymbol = targetText.replace(/[\d]/g, "");

    counter.innerText = "0" + targetSymbol;

    gsap.fromTo(
      counter,
      { textContent: 0 },
      {
        textContent: targetValue,
        duration: 1,
        ease: "power2.out",
        snap: { textContent: 1 },
        immediateRender: false,
        scrollTrigger: {
          trigger: counter.closest(".stats-pill"),
          start: "top 95%",
          toggleActions: "play none none none",
        },
        onUpdate: function () {
          counter.innerText =
            Math.floor(this.targets()[0].textContent) + targetSymbol;
        },
        onComplete: function () {
          counter.innerText = targetValue + targetSymbol;
        },
      },
    );
  });
  tl.eventCallback("onComplete", () => {
    ScrollTrigger.refresh();
  });

  const ctaBtn = document.querySelector(".number-section2 .btn");
  const ctaIcon = ctaBtn.querySelector("svg");

  const pulse = gsap.to(ctaBtn, {
    scale: 1.03,
    boxShadow: "0 4px 10px rgba(0, 85, 186, 0.15)",
    repeat: -1,
    yoyo: true,
    duration: 1.8,
    ease: "sine.inOut",
  });

  const hoverTl = gsap.timeline({ paused: true });
  hoverTl
    .to(ctaBtn, {
      scale: 1.06,
      duration: 0.3,
      ease: "power2.out",
    })
    .to(
      ctaIcon,
      {
        x: 6,
        duration: 0.3,
        ease: "power2.out",
      },
      0,
    );

  ctaBtn.addEventListener("mouseenter", () => {
    pulse.pause();
    hoverTl.play();
  });

  ctaBtn.addEventListener("mouseleave", () => {
    hoverTl.reverse();
    gsap.delayedCall(hoverTl.duration(), () => pulse.play());
  });

  gsap.to(".lift-always", {
    y: -100,
    scrollTrigger: { trigger: ".hero-section", start: "top top", scrub: true },
  });

  gsap.to(".lift-desktop", {
    y: -50,
    scrollTrigger: { trigger: ".hero-section", start: "top top", scrub: true },
  });
});
