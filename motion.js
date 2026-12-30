// All the movement on the page. Everything still works with animations turned off.
{
  const $ = (id) => document.getElementById(id);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = $("hero"), top = document.querySelector(".top"), make = $("make");
  const clamp = (n) => Math.min(1, Math.max(0, n)), part = (p, a, b) => clamp((p - a) / (b - a));

  // Things that rise into view
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: 0.15 });
  const watch = () => document.querySelectorAll(".rise,.item,.word").forEach((el) => {
    if (el.classList.contains("item")) el.style.setProperty("--n", [...el.parentNode.children].indexOf(el) % 3);
    seen.observe(el);
  });
  document.addEventListener("listed", watch); watch();

  const steps = [...document.querySelectorAll("#steps li")]; let step = -1;
  // The hand goes in and out, the popcorn goes down, and then the film starts
  const PK = [[316, 244, 0.99, 286], [358, 245, 0.98, 332], [237, 247, 0.92, 340], [320, 248, 1.03, 41], [296, 249, 0.86, 196], [310, 251, 0.8, 78], [268, 252, 1.03, 276], [250, 253, 1.0, 50], [318, 255, 0.83, 1], [357, 256, 0.85, 78], [375, 258, 1.02, 104], [373, 259, 0.93, 244], [253, 260, 1.04, 249], [376, 262, 1.02, 108], [277, 263, 0.84, 52], [227, 264, 0.88, 217], [215, 266, 0.97, 122], [267, 267, 1.0, 173], [267, 268, 0.92, 254], [221, 270, 1.04, 8], [345, 271, 1.01, 7], [353, 272, 0.89, 208], [208, 274, 0.81, 65], [387, 275, 0.85, 272], [383, 276, 1.04, 124], [272, 278, 0.93, 279], [222, 279, 0.99, 287], [372, 280, 0.81, 340], [217, 282, 0.89, 220], [386, 283, 0.88, 333], [309, 284, 0.88, 114], [232, 286, 0.82, 54], [341, 287, 1.05, 58], [202, 289, 1.05, 192], [279, 290, 0.86, 214], [373, 291, 0.91, 152], [200, 293, 1.03, 12], [299, 294, 1.01, 47], [353, 295, 1.04, 227], [367, 297, 0.83, 156], [217, 298, 1.01, 106], [289, 299, 1.05, 307], [415, 301, 0.91, 176], [356, 302, 0.92, 105], [276, 303, 0.84, 136], [422, 305, 1.04, 226], [300, 306, 0.88, 32], [242, 307, 1.0, 312], [264, 309, 1.0, 279], [351, 310, 0.97, 273], [264, 312, 0.98, 101], [296, 313, 0.99, 249], [245, 314, 1.04, 234], [322, 316, 0.8, 197], [232, 317, 0.97, 167], [388, 318, 0.96, 287], [258, 320, 0.96, 266], [393, 321, 0.89, 303], [405, 322, 0.97, 351], [431, 324, 0.93, 191], [203, 325, 1.01, 337], [293, 326, 0.97, 259], [368, 328, 0.84, 281], [324, 329, 0.97, 151], [337, 330, 0.99, 229], [367, 332, 0.81, 58], [282, 333, 0.96, 79], [357, 334, 0.96, 15], [291, 336, 0.86, 19], [185, 337, 0.88, 65]]; $("kn").innerHTML = PK.map(([x, y, s, r]) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-16 4Q-34-6-20-20Q-14-38 2-28Q20-38 24-18Q40-8 24 6Q22 24 4 18Q-12 26-16 4Z" fill="#fff3cf"/><path d="M-6-4Q2-14 10-4Q6 8-4 6Z" fill="#ffc94d"/></g>`).join(""); const kn = [...$("kn").children].map((g, i) => [PK[i][1], g]).sort((a, b) => a[0] - b[0]).map((q) => q[1]);
  function scene(p) {
    const e = part(p, 0.03, 0.74), left = Math.round((1 - e) * 70); kn.forEach((g, i) => { g.style.opacity = i >= 70 - left ? 1 : 0; });
    const k = (p * 14) % 1, u = p < 0.76 ? Math.abs(Math.sin(p * 44)) : 0.35; $("hn").setAttribute("transform", `translate(${330 + u * 60} ${330 - (1 - e) * 60 - u * 90}) rotate(${u * -10})`); $("hk").style.opacity = u > 0.3 && p < 0.76 ? 1 : 0; $("hn").style.opacity = p > 0.93 ? 0 : 1;
    const s = p < 0.26 ? 0 : p < 0.52 ? 1 : p < 0.78 ? 2 : 3; $("a0").style.opacity = s === 0 ? 1 : 0; $("a1").style.opacity = s === 1 ? 1 : 0; $("tx").style.opacity = s > 1 ? 1 : 0; $("tx").textContent = s === 2 ? "SOON" : "THE FILM"; $("sc").setAttribute("fill", ["#8fd3ff", "#ffb3c4", "#6b3fa0", "#2a0a14"][s]); $("tx").setAttribute("fill", s === 3 ? "#ffc94d" : "#fff"); $("bm").style.opacity = 0.07 + Math.abs(Math.sin(p * 90)) * 0.05;
  }
  const AT = [0, 0.26, 0.52, 0.78]; // where each step starts, from 0 to 1
  function play(p) {
    scene(p);
    const n = AT.filter((a) => p >= a).length - 1;
    if (n !== step) { step = n; steps.forEach((s, i) => s.classList.toggle("on", i === n)); make.dataset.step = n; }
  }
  function scrolled() {
    if (!still) hero.style.setProperty("--p", clamp(scrollY / (hero.offsetHeight - innerHeight > 9 ? hero.offsetHeight - innerHeight : innerHeight)).toFixed(3));
    top.classList.toggle("solid", scrollY > hero.offsetHeight - 80);
    const r = make.getBoundingClientRect(); play(clamp(-r.top / (r.height - innerHeight)));
  }
  addEventListener("scroll", scrolled, { passive: true }); addEventListener("resize", scrolled); scrolled();

  // Small things follow the pointer a little
  if (!still) hero.addEventListener("pointermove", (e) => {
    hero.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
    hero.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
  });

  // The product flies to the order
  document.addEventListener("added", ({ detail: img }) => {
    const open = $("open");
    open.classList.remove("bump"); void open.offsetWidth; open.classList.add("bump");
    if (still || !img) return;
    const a = img.getBoundingClientRect(), b = open.getBoundingClientRect(), f = img.cloneNode();
    f.className = "fly"; f.removeAttribute("loading");
    f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    document.body.append(f);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    f.animate([{ transform: "none" }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 120}px) rotate(180deg) scale(.7)`, offset: 0.5 }, { transform: `translate(${dx}px,${dy}px) rotate(360deg) scale(.1)`, opacity: 0.4 }], { duration: 750, easing: "ease-in-out" }).onfinish = () => f.remove();
  });
}
