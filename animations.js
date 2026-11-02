(() => {
  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.appendChild(progress);
  let scrollQueued = false;
  window.addEventListener("scroll", () => {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(() => {
      const range = document.documentElement.scrollHeight - innerHeight;
      progress.style.transform = `scaleX(${range > 0 ? scrollY / range : 0})`;
      scrollQueued = false;
    });
  }, { passive: true });

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  [8, 23, 41, 62, 78, 92].forEach((left, index) => {
    const petal = document.createElement("span");
    petal.className = "floating-petal";
    petal.setAttribute("aria-hidden", "true");
    petal.style.left = `${left}%`;
    petal.style.setProperty("--delay", `${-index * 3.8}s`);
    petal.style.setProperty("--duration", `${19 + index % 3 * 3}s`);
    petal.style.setProperty("--drift", `${(index % 2 ? 1 : -1) * (38 + index * 7)}px`);
    document.body.appendChild(petal);
  });
})();

(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const hero=document.querySelector(".hero");
  if(!hero)return;
  [[16,28],[82,24],[12,68],[88,73],[57,18]].forEach(([x,y],i)=>{
    const spark=document.createElement("i");spark.className="hero-spark";spark.setAttribute("aria-hidden","true");
    spark.style.left=x+"%";spark.style.top=y+"%";spark.style.setProperty("--spark-time",(6.5+i%3*1.2)+"s");spark.style.setProperty("--spark-delay",(-i*1.7)+"s");hero.appendChild(spark);
  });
})();

(() => {
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const timeline = document.querySelector(".timeline");
  const topButton = document.createElement("button");
  topButton.className = "back-to-top";
  topButton.type = "button";
  topButton.setAttribute("aria-label", "Back to top");
  topButton.innerHTML = "↑";
  document.body.appendChild(topButton);
  topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  const links = [...document.querySelectorAll(".nav a[href^='#']")];
  const sections = links.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const activeObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => link.classList.toggle("is-current", link.hash === `#${entry.target.id}`));
    }), { rootMargin: "-28% 0px -58% 0px" });
    sections.forEach(section => activeObserver.observe(section));
  }

  let queued = false;
  const update = () => {
    queued = false;
    topButton.classList.toggle("is-visible", window.scrollY > 560);
    if (timeline) {
      const rect = timeline.getBoundingClientRect();
      const distance = Math.max(1, rect.height - window.innerHeight * .38);
      timeline.style.setProperty("--timeline-progress", `${Math.max(0, Math.min(1, (window.innerHeight * .62 - rect.top) / distance))}`);
    }
  };
  window.addEventListener("scroll", () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  }, { passive: true });
  update();
})();

(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(pointer: fine)").matches) return;
  const hero = document.querySelector(".hero");
  if (!hero) return;
  let queued = false, pointX = 0, pointY = 0;
  hero.addEventListener("pointermove", event => {
    const bounds = hero.getBoundingClientRect();
    pointX = (event.clientX - bounds.left) / bounds.width - .5;
    pointY = (event.clientY - bounds.top) / bounds.height - .5;
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      hero.style.setProperty("--pointer-x", `${pointX.toFixed(3)}`);
      hero.style.setProperty("--pointer-y", `${pointY.toFixed(3)}`);
      queued = false;
    });
  }, { passive: true });
  hero.addEventListener("pointerleave", () => {
    hero.style.setProperty("--pointer-x", "0");
    hero.style.setProperty("--pointer-y", "0");
  }, { passive: true });
})();

(() => {
  const scenes = document.querySelectorAll("main > section");
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    scenes.forEach(scene => scene.classList.add("scene-ready"));
    return;
  }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("scene-ready");
    else entry.target.classList.remove("scene-ready");
  }), { threshold: 0, rootMargin: "-8% 0px -8% 0px" });
  scenes.forEach(scene => {
    scene.classList.add("scene-transition");
    observer.observe(scene);
  });
})();
