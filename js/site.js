/* Four arches, one for each house. Scrolling opens them into full rooms. */
(() => {
  const { $, all, calm, clamp, mix, ease, phone } = M; if (calm) return;
  const arches = all('.arch'), pen = $('.stage .pen'), rise = phone ? [.44, .5, .5, .44] : [.5, .58, .58, .5];
  M.each(() => {
    if (!M.near($('.open'))) return; const H = M.h * 1, p = M.p;
    arches.forEach((a, i) => { const k = ease(clamp((p - .06 - i * .05) / .5)), w = a.clientWidth, h = $('.stage').clientHeight, gap = (phone ? 4 : 14) * (1 - k), top = mix(h * (1 - rise[i]), 0, k), r = (w / 2 - gap) * (1 - k); a.style.clipPath = `inset(${top}px ${gap}px 0 ${gap}px round ${r}px ${r}px 0 0)`; });
    pen.style.opacity = 1 - clamp((p - .05) / .16);
  });
})();
