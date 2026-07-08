document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const header = document.getElementById("siteHeader");
  const menuButton = document.getElementById("menuButton");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-menu a");
  const progress = document.getElementById("scrollProgress");
  const revealItems = document.querySelectorAll(".reveal");
  const counters = document.querySelectorAll(".counter");
  const themeToggle = document.getElementById("themeToggle");
  const videoToggle = document.getElementById("videoToggle");
  const heroVideo = document.getElementById("heroVideo");
  const productCard = document.getElementById("productCard");
  const calculatorForm = document.getElementById("calculatorForm");
  const calculatorResult = document.getElementById("calculatorResult");
  const copyLinkButton = document.getElementById("copyLinkButton");
  const copyLinkMessage = document.getElementById("copyLinkMessage");

  let countersStarted = false;

  function loadSavedPreferences() {
    const savedTheme = localStorage.getItem("loopbox-theme");
    const savedVideo = localStorage.getItem("loopbox-video");

    if (savedTheme === "dark") {
      body.classList.add("dark-mode");
      if (themeToggle) themeToggle.checked = true;
    }

    if (savedVideo === "off") {
      body.classList.add("video-off");
      if (videoToggle) videoToggle.checked = false;
      if (heroVideo) heroVideo.pause();
    }
  }

  function setupMenu() {
    if (!menuButton || !navMenu) return;

    menuButton.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("show");
      menuButton.textContent = isOpen ? "×" : "☰";
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("show");
        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }

  function setupSwitches() {
    if (themeToggle) {
      themeToggle.addEventListener("change", () => {
        body.classList.toggle("dark-mode", themeToggle.checked);
        localStorage.setItem("loopbox-theme", themeToggle.checked ? "dark" : "light");
      });
    }

    if (videoToggle && heroVideo) {
      videoToggle.addEventListener("change", () => {
        const videoIsOn = videoToggle.checked;
        body.classList.toggle("video-off", !videoIsOn);
        localStorage.setItem("loopbox-video", videoIsOn ? "on" : "off");

        if (videoIsOn) {
          heroVideo.play().catch(() => {
            body.classList.add("video-off");
            videoToggle.checked = false;
          });
        } else {
          heroVideo.pause();
        }
      });

      heroVideo.addEventListener("error", () => {
        body.classList.add("video-off");
        videoToggle.checked = false;
      });
    }
  }

  function updateScrollProgress() {
    if (!progress) return;

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const percent = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    progress.style.width = `${percent}%`;
  }

  function revealOnScroll() {
    revealItems.forEach((item) => {
      const itemTop = item.getBoundingClientRect().top;
      const triggerPoint = window.innerHeight - 120;

      if (itemTop < triggerPoint) {
        item.classList.add("active");
      }
    });
  }

  function startCounters() {
    const impactSection = document.getElementById("impact");
    if (!impactSection || countersStarted) return;

    const impactTop = impactSection.getBoundingClientRect().top;

    if (impactTop < window.innerHeight - 170) {
      counters.forEach((counter) => {
        const target = Number(counter.dataset.target);
        let current = 0;
        const increment = Math.max(1, target / 95);

        function tick() {
          current += increment;

          if (current < target) {
            counter.textContent = Math.ceil(current);
            requestAnimationFrame(tick);
          } else {
            counter.textContent = target;
          }
        }

        tick();
      });

      countersStarted = true;
    }
  }

  function setActiveNavigation() {
    const sections = document.querySelectorAll("section[id]");
    let current = "";

    sections.forEach((section) => {
      const top = section.offsetTop - 140;
      const height = section.offsetHeight;

      if (window.scrollY >= top && window.scrollY < top + height) {
        current = section.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  }

  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 20);
  }

  function setupCalculator() {
    if (!calculatorForm || !calculatorResult) return;

    calculatorForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const boxes = Number(document.getElementById("boxes").value);
      const deposit = Number(document.getElementById("deposit").value);

      if (!boxes || !deposit || boxes <= 0 || deposit <= 0) {
        calculatorResult.textContent = "Please enter valid positive numbers.";
        return;
      }

      const refund = boxes * deposit;
      calculatorResult.textContent = `Customer refund: €${refund.toFixed(2)}`;
    });
  }

  function setupProductTilt() {
    if (!productCard) return;

    productCard.addEventListener("mousemove", (event) => {
      const rect = productCard.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateX = ((y / rect.height) - 0.5) * -8;
      const rotateY = ((x / rect.width) - 0.5) * 8;

      productCard.style.transform = `translateY(-12px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    productCard.addEventListener("mouseleave", () => {
      productCard.style.transform = "";
    });
  }


  function setupQrDemo() {
    const boxType = document.getElementById("qrBoxType");
    const boxId = document.getElementById("qrBoxId");
    const status = document.getElementById("qrStatus");
    const reuse = document.getElementById("qrReuse");
    const avoided = document.getElementById("qrAvoided");
    const location = document.getElementById("qrLocation");
    const nextStep = document.getElementById("qrNextStep");
    const progressBar = document.getElementById("qrProgressBar");

    if (!boxType || !boxId || !status || !reuse || !avoided || !location || !nextStep || !progressBar) return;

    const states = {
      return: {
        status: "Returned",
        location: "Campus Return Point A",
        nextStep: "Cleaning and inspection",
        progress: "45%"
      },
      clean: {
        status: "Cleaning",
        location: "Cleaning Partner Hub",
        nextStep: "Quality check",
        progress: "72%"
      },
      reuse: {
        status: "Ready for reuse",
        location: "Partner Café Inventory",
        nextStep: "Next delivery cycle",
        progress: "100%"
      }
    };

    function updateQrPanel(data) {
      if (data.type) boxType.textContent = data.type;
      if (data.id) boxId.textContent = data.id;
      if (data.reuseCount) {
        reuse.textContent = data.reuseCount;
        avoided.textContent = data.reuseCount;
      }
      if (data.status) status.textContent = data.status;
      if (data.location) location.textContent = data.location;
      if (data.nextStep) nextStep.textContent = data.nextStep;
      if (data.progress) progressBar.style.width = data.progress;
    }

    document.querySelectorAll("[data-box-type]").forEach((button) => {
      button.addEventListener("click", () => {
        updateQrPanel({
          type: button.dataset.boxType,
          id: button.dataset.boxId,
          reuseCount: button.dataset.reuse,
          status: "Returned",
          location: "Campus Return Point A",
          nextStep: "Cleaning and inspection",
          progress: "45%"
        });
        document.getElementById("qr-demo")?.scrollIntoView({ behavior: "smooth" });
      });
    });

    document.querySelectorAll("[data-qr-action]").forEach((button) => {
      button.addEventListener("click", () => {
        const action = button.dataset.qrAction;
        updateQrPanel(states[action]);
      });
    });
  }

  function setupFaq() {
    const faqButtons = document.querySelectorAll(".faq-question");

    faqButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const item = button.closest(".faq-item");
        const answer = item.querySelector(".faq-answer");
        const isOpen = item.classList.contains("open");

        document.querySelectorAll(".faq-item").forEach((faqItem) => {
          faqItem.classList.remove("open");
          const faqAnswer = faqItem.querySelector(".faq-answer");
          if (faqAnswer) faqAnswer.style.maxHeight = null;
        });

        if (!isOpen) {
          item.classList.add("open");
          answer.style.maxHeight = `${answer.scrollHeight}px`;
        }
      });
    });
  }

  function setupPilotForm() {
    const pilotForm = document.getElementById("pilotForm");
    const pilotMessage = document.getElementById("pilotMessage");

    if (!pilotForm || !pilotMessage) return;

    pilotForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("partnerName").value.trim();
      const type = document.getElementById("partnerType").value;

      if (!name || !type) {
        pilotMessage.textContent = "Please enter a name and choose a partner type.";
        return;
      }

      pilotMessage.textContent = `Pilot request prepared for ${name} as a ${type}. This is a front-end demo, so no message is sent.`;
      pilotForm.reset();
    });
  }


  function setupCopyLink() {
    if (!copyLinkButton || !copyLinkMessage) return;

    copyLinkButton.addEventListener("click", async () => {
      const currentLink = window.location.href;

      try {
        await navigator.clipboard.writeText(currentLink);
        copyLinkMessage.textContent = "Website link copied. After GitHub Pages or Netlify deployment, this will be your HTTPS link.";
      } catch (error) {
        copyLinkMessage.textContent = `Your website link: ${currentLink}`;
      }
    });
  }

  function handleScroll() {
    updateScrollProgress();
    revealOnScroll();
    startCounters();
    setActiveNavigation();
    updateHeaderState();
  }

  loadSavedPreferences();
  setupMenu();
  setupSwitches();
  setupCalculator();
  setupProductTilt();
  setupQrDemo();
  setupFaq();
  setupPilotForm();
  setupCopyLink();

  window.addEventListener("scroll", handleScroll, { passive: true });
  window.addEventListener("load", handleScroll);
  handleScroll();
});
