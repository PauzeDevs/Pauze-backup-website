(() => {
  const header = document.querySelector(".site-header");
  const toggle = header && header.querySelector(".menu-toggle");
  const mobilePanel = header && header.querySelector(".mobile-nav-panel");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (header && toggle && mobilePanel) {
    const closeMenu = () => {
      header.classList.remove("is-menu-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    };
    toggle.addEventListener("click", () => {
      const open = header.classList.toggle("is-menu-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    mobilePanel.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
    document.addEventListener("click", event => { if (!header.contains(event.target)) closeMenu(); });
  }

  const sections = [...document.querySelectorAll("#work,#about,#arcade,#build-log,#activity,#web-development,#support,#contact")];
  const navLinks = [...document.querySelectorAll(".nav-cluster a,.mobile-nav-panel a")];
  const setActive = id => navLinks.forEach(link => {
    if (link.getAttribute("href") === "#" + id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });

  const targets = [...new Set(document.querySelectorAll(
    "[data-reveal],.project,.about-heading,.about-content,.skills-strip,.build-note,.presence-card,.support-copy,.support-panel,.contact-bottom,.contact-hub"
  ))];
  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });
    targets.forEach((target,index) => {
      target.style.transitionDelay = (Math.min(index % 4,3) * 65) + "ms";
      revealObserver.observe(target);
    });
    const sectionObserver = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: "-22% 0px -58% 0px", threshold: [0,.15,.35,.6] });
    sections.forEach(section => sectionObserver.observe(section));
  } else {
    targets.forEach(target => target.classList.add("is-revealed"));
  }

  let frame = 0;
  const hero = document.querySelector(".hero");
  const updateScroll = () => {
    frame = 0;
    const max = Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
    const y = Math.max(0,window.scrollY);
    document.documentElement.style.setProperty("--page-progress",String(Math.min(1,y/max)));
    if (hero && !reduceMotion) {
      const amount = Math.min(1,y/Math.max(1,hero.offsetHeight));
      hero.style.setProperty("--hero-shift",(-amount*28)+"px");
      hero.style.setProperty("--hero-scale",String(1-amount*.035));
    }
  };
  const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(updateScroll); };
  window.addEventListener("scroll",onScroll,{passive:true});
  window.addEventListener("resize",onScroll,{passive:true});
  updateScroll();
  navLinks.forEach(link => link.addEventListener("click",() => {
    if (!header || !header.classList.contains("is-menu-open")) return;
    header.classList.remove("is-menu-open");
    toggle && toggle.setAttribute("aria-expanded","false");
    toggle && toggle.setAttribute("aria-label","Open menu");
  }));
})();