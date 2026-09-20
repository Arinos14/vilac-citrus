    window.addEventListener("DOMContentLoaded", () => {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const header = document.getElementById("pageHeader");
      const menuToggle = document.getElementById("menuToggle");
      const nav = document.getElementById("mainNav");
      const video = document.getElementById("heroVideo");
      const loader = document.getElementById("videoLoader");
      const videoStage = document.querySelector(".video-stage");
      const progressRing = document.getElementById("progressRing");
      const progressText = document.getElementById("progressText");
      const copy = document.querySelector('[data-parallax="copy"]');
      const scrollStage = document.getElementById("hero");
      const subHeroInner = document.querySelector(".hero-sub-inner");
      const empresaSection = document.getElementById("empresa");
      const empresaKicker = document.querySelector(".empresa-kicker");
      const empresaTitle = document.querySelector(".empresa-title");
      const empresaLead = document.querySelector(".empresa-lead");
      const empresaStats = document.querySelector(".empresa-stats");
      const empresaStory = document.querySelector(".empresa-story");
      const empresaStatCards = Array.from(document.querySelectorAll(".empresa-stat-card"));
      const productSection = document.getElementById("produtos");
      const productKicker = document.querySelector(".produto-kicker");
      const productTitle = document.querySelector(".produto-title");
      const productLead = document.querySelector(".produto-lead");
      const productCards = Array.from(document.querySelectorAll("#produtos .info-card"));
      const countUpElements = Array.from(document.querySelectorAll("[data-countup]"));
      const motionBlocks = [
        { type: "hero", element: scrollStage, target: copy },
        ...Array.from(document.querySelectorAll(".section")).map((section) => ({
          type: "section",
          element: section,
          target: section.querySelector(".section-inner")
        }))
      ].filter((item) => item.element && item.target);
      const glassItems = Array.from(document.querySelectorAll(".stat-card, .info-card, .channel-card, .contact-panel, .story-card, .commercial-callout"));
      let lenisRef = null;
      const scrollElementIntoView = (target, { immediate = false } = {}) => {
        if (!target) return;
        const offset = -Math.round(header.offsetHeight || 96);
        if (lenisRef && !prefersReducedMotion) {
          if (immediate) lenisRef.scrollTo(target, { offset, immediate: true });
          else lenisRef.scrollTo(target, { offset, duration: 1.05 });
        } else {
          target.scrollIntoView({ behavior: prefersReducedMotion || immediate ? "auto" : "smooth", block: "start" });
        }
      };
      const seekProxy = { time: 0, target: 0, lastSeekAt: 0 };
      const USE_SCROLL_SCRUB_VIDEO = false;
      const VIDEO_START_PROGRESS = 0.04;
      const VIDEO_SCROLL_CAP_PROGRESS = 0.985;
      const VIDEO_END_TRIM_SEC = 3.2;
      const rootStyle = document.documentElement.style;
      let targetTime = 0;
      let hasMetadata = false;
      let videoFailed = false;
      let motionStarted = false;
      let enhancementsStarted = false;
      let currentProgress = 0;
      let targetProgress = 0;
      let rafId = 0;
      let countUpObserver = null;
      let empresaRevealProgress = 0;
      let empresaCountStarted = false;

      const setHeaderState = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      };

      const scrollToCurrentHash = (delay = 90) => {
        if (!window.location.hash) return;
        const target = document.querySelector(window.location.hash);
        if (!target) return;
        window.setTimeout(() => scrollElementIntoView(target, { immediate: true }), delay);
      };

      setHeaderState();
      window.addEventListener("scroll", setHeaderState, { passive: true });

      menuToggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.textContent = isOpen ? "×" : "☰";
      });

      nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", (event) => {
          const target = document.querySelector(link.getAttribute("href"));
          if (target) {
            event.preventDefault();
            scrollElementIntoView(target);
            history.pushState(null, "", link.getAttribute("href"));
          }
          nav.classList.remove("is-open");
          menuToggle.setAttribute("aria-expanded", "false");
          menuToggle.textContent = "☰";
        });
      });

      window.addEventListener("load", () => {
        scrollToCurrentHash(120);
        syncGlobalMotion();
      });

      const hideLoader = () => loader.classList.add("is-hidden");

      const clamp = (value, min = 0, max = 1) => Math.max(min, Math.min(max, value));

      const getHeroCinematicProgress = () => {
        if (!scrollStage) return 0;
        const sectionTop = scrollStage.offsetTop;
        const sectionBottom = scrollStage.offsetTop + scrollStage.offsetHeight;
        const vh = window.innerHeight;
        const trackEnd = Math.max(sectionBottom - vh, sectionTop + 1);
        const scrollY = (() => {
          if (!lenisRef) return window.scrollY;
          if (typeof lenisRef.animatedScroll === "number") return lenisRef.animatedScroll;
          if (typeof lenisRef.scroll === "number") return lenisRef.scroll;
          return window.scrollY;
        })();
        const raw = (scrollY - sectionTop) / Math.max(trackEnd - sectionTop, 1);
        return clamp(raw, 0, 1);
      };

      const getScrubSpan = () => {
        if (!Number.isFinite(video.duration) || video.duration <= 0) return 0;
        return Math.max(video.duration - VIDEO_END_TRIM_SEC, 0.08);
      };

      const getScrubTimeCap = () => {
        const span = getScrubSpan();
        return Math.max(span - 0.035, 0);
      };

      const updateProgress = (progress) => {
        const clamped = clamp(progress);
        progressRing.style.setProperty("--progress", clamped.toFixed(4));
        progressText.textContent = `${String(Math.round(clamped * 100)).padStart(2, "0")}%`;
      };

      const applyVisualState = (progress) => {
        const clamped = clamp(progress);
        const isMobile = window.matchMedia("(max-width: 760px)").matches;
        const heroProgress = clamped;
        const opacity = isMobile ? 0.91 - clamped * 0.04 : 0.97 - clamped * 0.045;
        const heroBoost = (1 - heroProgress) * (isMobile ? 0.03 : 0.04);
        const scale = 1.012 + clamped * (isMobile ? 0.014 : 0.022);
        const y = clamped * (isMobile ? -3 : -8);
        const insetStart = isMobile ? 12 : 22;
        const insetEnd = isMobile ? 5 : 7;
        const insetPx = insetEnd + (insetStart - insetEnd) * (1 - clamped);

        rootStyle.setProperty("--global-progress", clamped.toFixed(4));
        rootStyle.setProperty("--video-opacity", clamp(opacity + heroBoost, isMobile ? 0.88 : 0.94, 1).toFixed(4));
        rootStyle.setProperty("--video-scale", scale.toFixed(4));
        rootStyle.setProperty("--video-y", `${y.toFixed(2)}px`);
        rootStyle.setProperty("--video-frame-inset", `${insetPx.toFixed(1)}px`);
        updateProgress(clamped);
      };

      const SCRUB_FPS = 30;
      const scrubQuantize = (t) => Math.round(t * SCRUB_FPS) / SCRUB_FPS;

      const syncVideoFromScroll = () => {
        if (!USE_SCROLL_SCRUB_VIDEO) return;
        if (!hasMetadata || prefersReducedMotion || video.readyState < 1) return;
        const cap = getScrubTimeCap();
        const vct = video.currentTime || 0;
        const now = performance.now();
        const isMobile = window.matchMedia("(max-width: 760px)").matches;
        const minSeekInterval = isMobile ? 92 : 72;
        let applyT;

        if (currentProgress >= 0.997) {
          applyT = scrubQuantize(cap);
        } else {
          applyT = scrubQuantize(Math.min(seekProxy.time, cap));
        }

        const diff = Math.abs(applyT - vct);
        const largeJump = diff > 0.42;
        if (diff < 0.055) return;
        if (!largeJump && now - seekProxy.lastSeekAt < minSeekInterval) return;

        if (video.seeking) {
          if (diff < 0.32) return;
        }

        try {
          video.currentTime = applyT;
          seekProxy.lastSeekAt = now;
        } catch (e) {
          /* ignore */
        }
      };

      const requestScrub = (progress) => {
        if (!USE_SCROLL_SCRUB_VIDEO) return;
        if (!hasMetadata || !Number.isFinite(video.duration) || video.duration <= 0) return;
        const scrubSpan = getScrubSpan();
        const cap = getScrubTimeCap();
        const scrollProgress = Math.max(0, Math.min(1, progress));
        const mappedProgress = VIDEO_START_PROGRESS + (VIDEO_SCROLL_CAP_PROGRESS - VIDEO_START_PROGRESS) * scrollProgress;
        targetTime = scrubSpan * mappedProgress;
        if (targetTime > cap) targetTime = cap;
        seekProxy.target = targetTime;
      };

      const getBlockPresence = (element) => {
        const rect = element.getBoundingClientRect();
        const viewport = window.innerHeight || document.documentElement.clientHeight;
        const enterStart = viewport * 0.96;
        const enterEnd = viewport * 0.34;
        const enter = clamp((enterStart - rect.top) / Math.max(enterStart - enterEnd, 1));
        const exit = clamp((rect.bottom - viewport * 0.08) / Math.max(viewport * 0.52, 1));
        return clamp(Math.min(enter, exit));
      };

      const getEmpresaScrollProgress = () => {
        if (!empresaSection) return 1;
        const rect = empresaSection.getBoundingClientRect();
        const viewport = window.innerHeight || document.documentElement.clientHeight;
        const isMobile = window.matchMedia("(max-width: 760px)").matches;
        const start = viewport * 0.94;
        const end = viewport * (isMobile ? 0.34 : 0.26);
        const progress = clamp((start - rect.top) / Math.max(start - end, 1));

        if (progress < 0.04 && rect.top > viewport * 0.82) {
          empresaCountStarted = false;
          countUpElements.forEach((element) => {
            element.dataset.countupStarted = "false";
            element.textContent = formatCountValue(element, 0);
          });
        }

        return progress;
      };

      const getSectionScrollProgress = (section) => {
        if (!section) return 1;
        const rect = section.getBoundingClientRect();
        const viewport = window.innerHeight || document.documentElement.clientHeight;
        const isMobile = window.matchMedia("(max-width: 760px)").matches;
        const start = viewport * 0.94;
        const end = viewport * (isMobile ? 0.34 : 0.26);
        return clamp((start - rect.top) / Math.max(start - end, 1));
      };

      const formatCountValue = (element, value) => {
        const prefix = (element.dataset.countup || "").replace(/[0-9]/g, "") || "";
        return `${prefix}${String(value).padStart(2, "0")}`;
      };

      const startCountUp = (element) => {
        if (!element || element.dataset.countupStarted === "true") return;
        element.dataset.countupStarted = "true";
        const target = Number(element.dataset.countupTarget || 0);

        if (prefersReducedMotion || target <= 0) {
          element.textContent = formatCountValue(element, target);
          return;
        }

        const durationMs = Number(element.dataset.countupDuration || 1500);
        const stepMs = Math.max(durationMs / target, 16);
        const startTime = performance.now();

        const tick = (now) => {
          const elapsed = now - startTime;
          const current = Math.min(target, Math.floor(elapsed / stepMs));
          element.textContent = formatCountValue(element, current);
          if (current < target) window.requestAnimationFrame(tick);
        };

        window.requestAnimationFrame(tick);
      };

      const initCountUps = () => {
        if (!countUpElements.length) return;

        countUpElements.forEach((element) => {
          element.textContent = formatCountValue(element, 0);
        });

        if (prefersReducedMotion || !("IntersectionObserver" in window)) {
          return;
        }
      };

      const applyBlockMotion = (progress) => {
        const isMobile = window.matchMedia("(max-width: 760px)").matches;
        const subHeroReveal = clamp((progress - 0.38) / 0.62);

        if (subHeroInner) {
          const subHeroY = (1 - subHeroReveal) * (isMobile ? 18 : 32);
          rootStyle.setProperty("--subhero-alpha", subHeroReveal.toFixed(4));
          rootStyle.setProperty("--subhero-y", `${subHeroY.toFixed(2)}px`);
        }

        const empresaProgress = empresaRevealProgress;
        const kickerProgress = clamp(empresaProgress / 0.30);
        const titleProgress = clamp((empresaProgress - 0.06) / 0.50);
        const leadProgress = clamp((empresaProgress - 0.10) / 0.52);

        if (empresaKicker) {
          rootStyle.setProperty("--empresa-kicker-alpha", kickerProgress.toFixed(4));
          rootStyle.setProperty("--empresa-kicker-y", `${((1 - kickerProgress) * (isMobile ? -6 : -10)).toFixed(2)}px`);
        }

        if (empresaTitle) {
          rootStyle.setProperty("--empresa-title-alpha", titleProgress.toFixed(4));
          rootStyle.setProperty("--empresa-title-x", `${((1 - titleProgress) * (isMobile ? 0 : -34)).toFixed(2)}px`);
          rootStyle.setProperty("--empresa-title-y", `${((1 - titleProgress) * (isMobile ? 18 : 12)).toFixed(2)}px`);
          rootStyle.setProperty("--empresa-title-scale", `${(0.982 + titleProgress * 0.018).toFixed(4)}`);
        }

        if (empresaLead) {
          rootStyle.setProperty("--empresa-lead-alpha", leadProgress.toFixed(4));
          rootStyle.setProperty("--empresa-lead-x", `${((1 - leadProgress) * (isMobile ? 0 : -26)).toFixed(2)}px`);
          rootStyle.setProperty("--empresa-lead-y", `${((1 - leadProgress) * (isMobile ? 14 : 10)).toFixed(2)}px`);
          rootStyle.setProperty("--empresa-lead-scale", `${(0.986 + leadProgress * 0.014).toFixed(4)}`);
        }

        if (empresaStats) {
          const statsProgress = clamp((empresaProgress - 0.24) / 0.66);
          rootStyle.setProperty("--empresa-stats-alpha", statsProgress.toFixed(4));
          rootStyle.setProperty("--empresa-stats-x", `${((1 - statsProgress) * (isMobile ? 0 : -18)).toFixed(2)}px`);
        }

        if (empresaStory) {
          const storyProgress = clamp((empresaProgress - 0.20) / 0.68);
          rootStyle.setProperty("--empresa-story-alpha", storyProgress.toFixed(4));
          rootStyle.setProperty("--empresa-story-x", `${((1 - storyProgress) * (isMobile ? 0 : 72)).toFixed(2)}px`);
          rootStyle.setProperty("--empresa-story-scale", `${(0.984 + storyProgress * 0.016).toFixed(4)}`);
        }

        empresaStatCards.forEach((card, index) => {
          const stagger = index * (isMobile ? 0.055 : 0.085);
          const base = clamp((empresaProgress - 0.26 - stagger) / 0.50);
          const easedPresence = base * base * (3 - 2 * base);
          card.style.setProperty("--empresa-stat-alpha", easedPresence.toFixed(4));
          card.style.setProperty("--empresa-stat-x", `${((1 - easedPresence) * (isMobile ? 0 : -76)).toFixed(2)}px`);
          card.style.setProperty("--empresa-stat-y", `${((1 - easedPresence) * (isMobile ? 18 : 10)).toFixed(2)}px`);
          card.style.setProperty("--empresa-stat-scale", `${(0.976 + easedPresence * 0.024).toFixed(4)}`);
        });

        const productProgress = getSectionScrollProgress(productSection);
        const productKickerProgress = clamp(productProgress / 0.28);
        const productTitleProgress = clamp((productProgress - 0.06) / 0.50);
        const productLeadProgress = clamp((productProgress - 0.10) / 0.52);

        if (productKicker) {
          rootStyle.setProperty("--produto-kicker-alpha", productKickerProgress.toFixed(4));
          rootStyle.setProperty("--produto-kicker-y", `${((1 - productKickerProgress) * (isMobile ? -6 : -10)).toFixed(2)}px`);
        }

        if (productTitle) {
          rootStyle.setProperty("--produto-title-alpha", productTitleProgress.toFixed(4));
          rootStyle.setProperty("--produto-title-x", "0px");
          rootStyle.setProperty("--produto-title-y", `${((1 - productTitleProgress) * (isMobile ? -16 : -28)).toFixed(2)}px`);
          rootStyle.setProperty("--produto-title-scale", `${(0.982 + productTitleProgress * 0.018).toFixed(4)}`);
        }

        if (productLead) {
          rootStyle.setProperty("--produto-lead-alpha", productLeadProgress.toFixed(4));
          rootStyle.setProperty("--produto-lead-x", "0px");
          rootStyle.setProperty("--produto-lead-y", `${((1 - productLeadProgress) * (isMobile ? -12 : -20)).toFixed(2)}px`);
          rootStyle.setProperty("--produto-lead-scale", `${(0.986 + productLeadProgress * 0.014).toFixed(4)}`);
        }

        productCards.forEach((card, index) => {
          const stagger = index * (isMobile ? 0.04 : 0.055);
          const base = clamp((productProgress - 0.22 - stagger) / 0.54);
          const easedPresence = base * base * (3 - 2 * base);
          const column = index % 3;
          const rowLift = Math.floor(index / 3) * (isMobile ? 2 : 4);
          const desktopX = column === 0 ? -34 : column === 2 ? 38 : 0;
          const desktopY = column === 1 ? 36 + rowLift : 18 + rowLift;
          card.style.setProperty("--product-card-alpha", easedPresence.toFixed(4));
          card.style.setProperty("--product-card-x", `${((1 - easedPresence) * (isMobile ? 0 : desktopX)).toFixed(2)}px`);
          card.style.setProperty("--product-card-y", `${((1 - easedPresence) * (isMobile ? 22 : desktopY)).toFixed(2)}px`);
          card.style.setProperty("--product-card-scale", `${(0.974 + easedPresence * 0.026).toFixed(4)}`);
        });

        if (!empresaCountStarted && empresaProgress >= 0.62) {
          empresaCountStarted = true;
          countUpElements.forEach((element) => startCountUp(element));
        }

        motionBlocks.forEach(({ type, element, target }) => {
          if (type === "hero") {
            const heroDepth = clamp(progress);
            const y = heroDepth * (isMobile ? -12 : -22);
            const alpha = 1 - heroDepth * (isMobile ? 0.10 : 0.16);
            target.style.opacity = clamp(alpha, 0.82, 1).toFixed(4);
            target.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
            return;
          }

          const presence = getBlockPresence(element);
          const y = (1 - presence) * (isMobile ? 8 : 12);
          const scale = 1;
          const alpha = 0.86 + presence * 0.14;

          target.style.setProperty("--section-alpha", alpha.toFixed(4));
          target.style.setProperty("--section-y", `${y.toFixed(2)}px`);
          target.style.setProperty("--section-scale", scale.toFixed(4));
        });

        glassItems.forEach((item, index) => {
          const presence = getBlockPresence(item);
          const stagger = (index % 3) * 0.018;
          const easedPresence = clamp((presence - stagger) / 0.92);
          const y = (1 - easedPresence) * (isMobile ? 6 : 10);
          const alpha = 1;

          item.style.setProperty("--card-alpha", alpha.toFixed(4));
          item.style.setProperty("--card-y", `${y.toFixed(2)}px`);
        });
      };

      const updateGlobalAnimation = (progress) => {
        applyVisualState(progress);
        applyBlockMotion(progress);
      };

      const motionTick = () => {
        rafId = 0;
        const delta = targetProgress - currentProgress;
        currentProgress += delta * 0.26;
        if (Math.abs(delta) < 0.0008) currentProgress = targetProgress;
        empresaRevealProgress = getEmpresaScrollProgress();

        updateGlobalAnimation(currentProgress);
        requestScrub(currentProgress);
        seekProxy.time += (seekProxy.target - seekProxy.time) * (window.matchMedia("(max-width: 760px)").matches ? 0.18 : 0.14);
        if (Math.abs(seekProxy.target - seekProxy.time) < 0.01) seekProxy.time = seekProxy.target;
        syncVideoFromScroll();

        if (Math.abs(targetProgress - currentProgress) > 0.0008 || Math.abs(seekProxy.target - seekProxy.time) > 0.01) {
          rafId = window.requestAnimationFrame(motionTick);
        }
      };

      const requestMotionFrame = () => {
        if (!rafId) rafId = window.requestAnimationFrame(motionTick);
      };

      const syncGlobalMotion = () => {
        targetProgress = getHeroCinematicProgress();
        requestMotionFrame();
      };

      const onWindowScrollMotion = () => syncGlobalMotion();

      const startGlobalMotion = () => {
        if (motionStarted) return;
        motionStarted = true;

        if (prefersReducedMotion) {
          currentProgress = 0;
          targetProgress = 0;
          updateGlobalAnimation(0);
          motionBlocks.forEach(({ target }) => {
            target.style.opacity = "1";
            target.style.transform = "none";
            target.style.setProperty("--section-alpha", "1");
            target.style.setProperty("--section-y", "0px");
            target.style.setProperty("--section-scale", "1");
          });
          rootStyle.setProperty("--empresa-kicker-alpha", "1");
          rootStyle.setProperty("--empresa-kicker-y", "0px");
          rootStyle.setProperty("--empresa-title-alpha", "1");
          rootStyle.setProperty("--empresa-title-x", "0px");
          rootStyle.setProperty("--empresa-title-y", "0px");
          rootStyle.setProperty("--empresa-title-scale", "1");
          rootStyle.setProperty("--empresa-lead-alpha", "1");
          rootStyle.setProperty("--empresa-lead-x", "0px");
          rootStyle.setProperty("--empresa-lead-y", "0px");
          rootStyle.setProperty("--empresa-lead-scale", "1");
          rootStyle.setProperty("--empresa-stats-alpha", "1");
          rootStyle.setProperty("--empresa-stats-x", "0px");
          rootStyle.setProperty("--empresa-story-alpha", "1");
          rootStyle.setProperty("--empresa-story-x", "0px");
          rootStyle.setProperty("--empresa-story-scale", "1");
          rootStyle.setProperty("--produto-kicker-alpha", "1");
          rootStyle.setProperty("--produto-kicker-y", "0px");
          rootStyle.setProperty("--produto-title-alpha", "1");
          rootStyle.setProperty("--produto-title-x", "0px");
          rootStyle.setProperty("--produto-title-y", "0px");
          rootStyle.setProperty("--produto-title-scale", "1");
          rootStyle.setProperty("--produto-lead-alpha", "1");
          rootStyle.setProperty("--produto-lead-x", "0px");
          rootStyle.setProperty("--produto-lead-y", "0px");
          rootStyle.setProperty("--produto-lead-scale", "1");
          empresaStatCards.forEach((card) => {
            card.style.setProperty("--empresa-stat-alpha", "1");
            card.style.setProperty("--empresa-stat-x", "0px");
            card.style.setProperty("--empresa-stat-y", "0px");
            card.style.setProperty("--empresa-stat-scale", "1");
          });
          productCards.forEach((card) => {
            card.style.setProperty("--product-card-alpha", "1");
            card.style.setProperty("--product-card-x", "0px");
            card.style.setProperty("--product-card-y", "0px");
            card.style.setProperty("--product-card-scale", "1");
          });
          rootStyle.setProperty("--subhero-alpha", "1");
          rootStyle.setProperty("--subhero-y", "0px");
          glassItems.forEach((item) => {
            item.style.setProperty("--card-alpha", "1");
            item.style.setProperty("--card-y", "0px");
          });
          countUpElements.forEach((element) => {
            element.dataset.countupStarted = "true";
            element.textContent = formatCountValue(element, Number(element.dataset.countupTarget || 0));
          });
          updateProgress(0);
          scrollToCurrentHash(120);
          return;
        }

        currentProgress = getHeroCinematicProgress();
        targetProgress = currentProgress;
        empresaRevealProgress = getEmpresaScrollProgress();
        requestScrub(currentProgress);
        seekProxy.time = seekProxy.target;
        updateGlobalAnimation(currentProgress);

        window.addEventListener("scroll", onWindowScrollMotion, { passive: true });
        window.addEventListener("resize", syncGlobalMotion);
        syncGlobalMotion();
        scrollToCurrentHash(120);
      };

      const initMotion = () => {
        startGlobalMotion();

        if (enhancementsStarted) return;

        if (!window.gsap) return;

        enhancementsStarted = true;

        if (window.ScrollTrigger) {
          gsap.registerPlugin(ScrollTrigger);
          ScrollTrigger.config({ ignoreMobileResize: true });
        }

        if (!prefersReducedMotion && window.Lenis) {
          window.removeEventListener("scroll", onWindowScrollMotion);
          const lenis = new Lenis({
            duration: 1.05,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
            smoothTouch: false,
            wheelMultiplier: 1,
            touchMultiplier: 1,
            lerp: 0.14
          });
          lenisRef = lenis;
          lenis.on("scroll", () => {
            syncGlobalMotion();
            if (window.ScrollTrigger) ScrollTrigger.update();
          });
          if (window.ScrollTrigger) {
            ScrollTrigger.scrollerProxy(document.documentElement, {
              scrollTop(value) {
                if (arguments.length) lenis.scrollTo(value, { immediate: true });
                return lenis.scroll;
              },
              getBoundingClientRect() {
                return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
              }
            });
          }
          gsap.ticker.add((time) => lenis.raf(time * 1000));
          gsap.ticker.lagSmoothing(0);
        }

        gsap.timeline({ defaults: { ease: "power3.out" } })
          .from(copy, { y: 10, autoAlpha: 0.92, duration: 0.65 }, 0.05);

        if (window.ScrollTrigger) ScrollTrigger.refresh();

        if (prefersReducedMotion) {
          updateProgress(0);
          scrollToCurrentHash(120);
        }
      };

      const onMetadata = () => {
        hasMetadata = true;
        if (USE_SCROLL_SCRUB_VIDEO || prefersReducedMotion) {
          video.pause();
          const scrubSpan = getScrubSpan();
          const cap = getScrubTimeCap();
          const initialTime = scrubQuantize(Math.min(scrubSpan * VIDEO_START_PROGRESS, cap));
          seekProxy.time = initialTime;
          targetTime = initialTime;
          try {
            video.currentTime = initialTime;
          } catch (e) {
            /* ignore */
          }
        } else {
          video.playbackRate = window.matchMedia("(max-width: 760px)").matches ? 0.92 : 1;
          const playAttempt = video.play();
          if (playAttempt && typeof playAttempt.catch === "function") {
            playAttempt.catch(() => {
              videoStage?.classList.add("is-fallback");
              loader.textContent = window.VilacI18n ? window.VilacI18n.t("Prévia visual") : "Prévia visual";
            });
          }
        }
        hideLoader();
        initCountUps();
        initMotion();
        syncGlobalMotion();
      };

      video.addEventListener("loadedmetadata", onMetadata, { once: true });
      video.addEventListener("canplay", hideLoader, { once: true });
      video.addEventListener("error", () => {
        videoFailed = true;
        videoStage?.classList.add("is-fallback");
        loader.textContent = window.VilacI18n ? window.VilacI18n.t("Prévia visual") : "Prévia visual";
        hideLoader();
        initCountUps();
        initMotion();
        syncGlobalMotion();
      }, { once: true });
      video.addEventListener("ended", () => {
        if (!hasMetadata || prefersReducedMotion || !USE_SCROLL_SCRUB_VIDEO) return;
        try {
          video.pause();
          const cap = getScrubTimeCap();
          const endSnap = scrubQuantize(cap);
          if (video.currentTime > endSnap + 0.02) video.currentTime = endSnap;
        } catch (e) {
          /* ignore */
        }
      });

      window.setTimeout(() => {
        if (!hasMetadata && !videoFailed) {
          videoFailed = true;
          videoStage?.classList.add("is-fallback");
          loader.textContent = window.VilacI18n ? window.VilacI18n.t("Prévia visual") : "Prévia visual";
          hideLoader();
          initCountUps();
          initMotion();
          syncGlobalMotion();
        }
      }, 2600);

      video.load();
    });
